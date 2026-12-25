/**
 * Zapisy na zajęcia MBSM – skrypt przypięty do prywatnego Arkusza Google.
 * Instalacja krok po kroku: docs/zapisy.md.
 *
 * Strona pyta o wolne miejsca (doGet) i wysyła zgłoszenia (doPost).
 * Na zewnątrz wychodzi tylko liczba miejsc, nigdy dane uczestników.
 */
var USTAWIENIA = 'Ustawienia';
var ZGLOSZENIA = 'Zgłoszenia'; // stara, wspólna lista (do 25.12.2026); skrypt tylko z niej przenosi
var STYLE = { kraul: 'kraul', zabka: 'żabka', grzbiet: 'grzbiet', delfin: 'delfin' };
var ZAPISANY = 'Zapisany';
var REZYGNACJA = 'Rezygnacja';
var PRZENIESIONE = 'Przeniesione do zakładki';
/** Kolumny zakładki wydarzenia. Skrypt szuka ich po nagłówku, więc kolejność można zmieniać, nazw nie. */
var KOLUMNY = ['Data zgłoszenia', 'Uczestnik', 'Wiek', 'Style pływania', 'Rodzic / opiekun', 'Telefon', 'E-mail', 'Zgoda', 'Status', 'E-mail z potwierdzeniem'];
var KOLUMNY_DOROSLI = ['Data zgłoszenia', 'Uczestnik', 'Telefon', 'E-mail', 'Potwierdzenia', 'Zgoda', 'Status', 'E-mail z potwierdzeniem'];

/** Uruchom po wklejeniu skryptu: tworzy Ustawienia i rozdziela stare zapisy na zakładki. Można uruchamiać wielokrotnie. */
function konfiguracja() {
  var plik = SpreadsheetApp.getActiveSpreadsheet();
  var nowy = !plik.getSheetByName(USTAWIENIA);
  if (nowy) {
    var u = plik.insertSheet(USTAWIENIA);
    u.getRange(1, 1, 2, 6).setValues([
      ['Kod zajęć (nie zmieniać)', 'Nazwa', 'Liczba miejsc', 'Zapisy otwarte', 'Informacje do e-maila', 'E-mail organizatora'],
      ['zajecia-basenowe-klub', 'Zajęcia basenowe – projekt „KLUB”', 4, 'TAK',
        'Wtorki 18:00–19:00, od 12 stycznia do końca czerwca 2027, Pływalnia ACS AMW Gdynia', 's.borek@mbsm.org.pl'],
    ]);
    u.getRange('D2:D100').setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(['TAK', 'NIE'], true).build());
    u.setFrozenRows(1);
  }
  SpreadsheetApp.flush();

  if (nowy) {
    // Próba poczty: konto Google bez Gmaila (np. adres we własnej domenie) nie może wysyłać e-maili ze skryptu.
    var organizator = String(plik.getSheetByName(USTAWIENIA).getRange('F2').getValue()).trim();
    if (!mail_(organizator, 'Zapisy MBSM: poczta działa', ['To próbna wiadomość ze skryptu zapisów. Potwierdzenia dla uczestników będą wysyłane z tego konta.'])) {
      throw new Error('Arkusz jest gotowy, ale to konto Google nie może wysyłać e-maili. Napisz o tym Claude.');
    }
  }

  // Zapisy ze starej, wspólnej zakładki trafiają do osobnych zakładek wydarzeń.
  var blokada = LockService.getScriptLock();
  blokada.waitLock(20000);
  try {
    plik.getSheetByName(USTAWIENIA).getDataRange().getValues().slice(1).forEach(function (w) {
      var z = zajecia_(String(w[0]).trim());
      if (z && stareZgloszenia_(z.kod).length) przenies_(z);
    });
    SpreadsheetApp.flush();
  } finally {
    blokada.releaseLock();
  }
  console.log('Gotowe.');
}

/** Wolne miejsca: ?zajecia=<kod>. */
function doGet(e) {
  var z = zajecia_(e && e.parameter && e.parameter.zajecia);
  if (!z) return json_({ ok: false, error: 'closed' });
  var wolne = Math.max(0, z.limit - aktywne_(z.kod).length);
  return json_({ ok: true, open: z.otwarte, limit: z.limit, left: wolne });
}

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'invalid' }); }
  if (!d || typeof d !== 'object') return json_({ ok: false, error: 'invalid' });
  if (d.website) return json_({ ok: false, error: 'invalid' }); // pole-pułapka na boty

  var zgl = sprawdz_(d);
  if (!zgl) return json_({ ok: false, error: 'invalid' });

  var z, wiersz, wolne;
  var arkusz;
  // Blokada: dwa zgłoszenia naraz nie zajmą tego samego ostatniego miejsca.
  var blokada = LockService.getScriptLock();
  if (!blokada.tryLock(20000)) return json_({ ok: false, error: 'busy' });
  try {
    z = zajecia_(d.zajecia);
    if (!z || !z.otwarte) return json_({ ok: false, error: 'closed' });
    var zapisani = aktywne_(z.kod);
    var powtorka = zapisani.some(function (r) {
      return norm_(r['Uczestnik']) === norm_(zgl.uczestnik) && norm_(r['E-mail']) === norm_(zgl.email);
    });
    if (powtorka) return json_({ ok: false, error: 'duplicate' });
    if (zapisani.length >= z.limit) return json_({ ok: false, error: 'full' });
    arkusz = przenies_(z, zgl.dorosly);
    var rekord = {
      'Data zgłoszenia': new Date(), 'Uczestnik': zgl.uczestnik, 'Telefon': zgl.telefon, 'E-mail': zgl.email,
      'Zgoda': 'TAK', 'Status': ZAPISANY,
    };
    if (zgl.dorosly) rekord['Potwierdzenia'] = zgl.oswiadczenia;
    else {
      rekord['Wiek'] = zgl.wiek;
      rekord['Style pływania'] = zgl.style.join(', ') || 'nie zaznaczono';
      rekord['Rodzic / opiekun'] = zgl.opiekun;
    }
    wiersz = dopisz_(arkusz, rekord);
    SpreadsheetApp.flush();
    wolne = z.limit - zapisani.length - 1;
  } finally {
    blokada.releaseLock();
  }

  // Zgłoszenie jest już zapisane: błąd poczty nie może go cofnąć.
  var wyslano = potwierdzenie_(z, zgl, d.lang === 'en');
  arkusz.getRange(wiersz, kolumna_(arkusz, 'E-mail z potwierdzeniem')).setValue(wyslano ? 'wysłany' : 'NIE WYSŁANO');
  powiadomienie_(z, zgl, wolne, arkusz);
  return json_({ ok: true, left: wolne, mail: wyslano });
}

/** Ustawienia zajęć. Puste lub błędne „Liczba miejsc” = zapisy zamknięte. */
function zajecia_(kod) {
  if (!kod) return null;
  var wiersze = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(USTAWIENIA).getDataRange().getValues();
  for (var i = 1; i < wiersze.length; i++) {
    var w = wiersze[i];
    if (String(w[0]).trim() !== kod) continue;
    var limit = Math.floor(Number(w[2])) || 0;
    return {
      kod: kod, nazwa: String(w[1]), limit: Math.max(0, limit),
      otwarte: limit > 0 && norm_(w[3]) === 'tak',
      info: String(w[4]), organizator: String(w[5]).trim(),
    };
  }
  return null;
}

/** Zgłoszenia zajmujące miejsce (wszystkie poza „Rezygnacja”). */
function aktywne_(kod) {
  var arkusz = zakladka_(kod);
  return (arkusz ? rekordy_(arkusz) : []).concat(stareZgloszenia_(kod)).filter(function (r) {
    return czysty_(r['Uczestnik']) && norm_(r['Status']) !== norm_(REZYGNACJA);
  });
}

/** Zakładka wydarzenia. Pamiętana po numerze, więc można zmieniać jej nazwę. */
function zakladka_(kod) {
  var id = PropertiesService.getScriptProperties().getProperty('zakladka:' + kod);
  if (!id) return null;
  return SpreadsheetApp.getActiveSpreadsheet().getSheets().filter(function (s) { return String(s.getSheetId()) === id; })[0] || null;
}

function nowaZakladka_(z, dorosli) {
  var plik = SpreadsheetApp.getActiveSpreadsheet();
  // Nazwa z Ustawień bez znaków niedozwolonych. Zajęta (np. zakładka dodana ręcznie) = kolejny numer.
  var baza = ('Zapisy – ' + z.nazwa).replace(/[\[\]*?:\/\\']/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90);
  var nazwa = baza;
  for (var n = 2; plik.getSheetByName(nazwa); n++) nazwa = baza + ' (' + n + ')';
  var kolumny = dorosli ? KOLUMNY_DOROSLI : KOLUMNY;
  var a = plik.insertSheet(nazwa, plik.getSheets().length);
  a.getRange(1, 1, 1, kolumny.length).setValues([kolumny]).setFontWeight('bold');
  a.getRange(2, kolumny.indexOf('Status') + 1, 999, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList([ZAPISANY, REZYGNACJA], true).build());
  a.setFrozenRows(1);
  PropertiesService.getScriptProperties().setProperty('zakladka:' + z.kod, String(a.getSheetId()));
  return a;
}

/** Zakładka wydarzenia (w razie potrzeby nowa) z dopisanymi zapisami ze starej listy. Wywołuj tylko pod blokadą. */
function przenies_(z, dorosli) {
  var stare = stareZgloszenia_(z.kod);
  var arkusz = zakladka_(z.kod) || nowaZakladka_(z, stare.length ? stare[0].dorosly : dorosli);
  if (stare.length) {
    var lista = stare[0].arkusz, nr = stare[0].znacznik;
    if (lista.getMaxColumns() < nr) lista.insertColumnsAfter(lista.getMaxColumns(), nr - lista.getMaxColumns());
    lista.getRange(1, nr).setValue(PRZENIESIONE);
  }
  stare.forEach(function (r) {
    var rekord = {};
    KOLUMNY.concat('Potwierdzenia').forEach(function (k) { if (r[k] !== undefined && r[k] !== '') rekord[k] = r[k]; });
    dopisz_(arkusz, rekord);
    // Wiersz w starej zakładce zostaje, tylko oznaczony: nie policzy się i nie przeniesie drugi raz.
    r.arkusz.getRange(r.wiersz, r.znacznik).setValue(arkusz.getName());
  });
  return arkusz;
}

/** Zapisy ze starej, wspólnej zakładki, których jeszcze nie przeniesiono. */
function stareZgloszenia_(kod) {
  var arkusz = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ZGLOSZENIA);
  if (!arkusz || !arkusz.getLastRow()) return [];
  var dane = arkusz.getDataRange().getValues();
  var znacznik = dane[0].indexOf(PRZENIESIONE);
  if (znacznik < 0) znacznik = Math.max(11, dane[0].length);
  return dane.map(function (r, i) {
    var dorosly = r[5] === 'Potwierdzenia zaznaczone' || /: TAK$/.test(r[5]); // zależnie od wersji skryptu
    var o = {
      kod: String(r[1]).trim(), przeniesiony: !!r[znacznik], arkusz: arkusz, wiersz: i + 1, znacznik: znacznik + 1, dorosly: dorosly,
      'Data zgłoszenia': r[0], 'Uczestnik': r[2], 'Telefon': r[6], 'E-mail': r[7], 'Zgoda': r[8], 'Status': r[9], 'E-mail z potwierdzeniem': r[10],
    };
    if (dorosly) o['Potwierdzenia'] = r[5];
    else { o['Wiek'] = r[3]; o['Style pływania'] = r[4]; o['Rodzic / opiekun'] = r[5]; }
    return o;
  }).slice(1).filter(function (o) { return o.kod === kod && !o.przeniesiony && czysty_(o['Uczestnik']); });
}

/** Wiersze zakładki wydarzenia jako obiekty { nagłówek: wartość }. */
function rekordy_(arkusz) {
  var dane = arkusz.getDataRange().getValues();
  var naglowki = naglowki_(dane[0]);
  return dane.slice(1).map(function (r) {
    var o = {};
    naglowki.forEach(function (n, i) { if (n && !(n in o)) o[n] = r[i]; });
    return o;
  });
}

/** Bez tych nagłówków nie da się policzyć miejsc: lepiej błąd niż zapisy ponad limit. */
function naglowki_(wiersz) {
  var n = wiersz.map(czysty_);
  ['Uczestnik', 'E-mail', 'Status'].forEach(function (k) {
    if (n.indexOf(k) < 0) throw new Error('W pierwszym wierszu zakładki brakuje nagłówka „' + k + '”.');
  });
  return n;
}

/** Numer kolumny o danym nagłówku; brakującą dopisuje na końcu. */
function kolumna_(arkusz, nazwa) {
  var szer = arkusz.getLastColumn();
  var i = naglowki_(arkusz.getRange(1, 1, 1, szer).getValues()[0]).indexOf(nazwa);
  if (i >= 0) return i + 1;
  if (arkusz.getMaxColumns() <= szer) arkusz.insertColumnsAfter(szer, 1);
  arkusz.getRange(1, szer + 1).setValue(nazwa);
  return szer + 1;
}

function dopisz_(arkusz, rekord) {
  var nr = Object.keys(rekord).map(function (k) { return [kolumna_(arkusz, k), rekord[k]]; });
  var wiersz = arkusz.getLastRow() + 1;
  var pola = [];
  for (var i = 0; i < arkusz.getLastColumn(); i++) pola.push('');
  nr.forEach(function (p) { pola[p[0] - 1] = typeof p[1] === 'string' ? tekst_(p[1]) : p[1]; });
  if (wiersz > arkusz.getMaxRows()) arkusz.insertRowsAfter(arkusz.getMaxRows(), 100);
  arkusz.getRange(wiersz, 1, 1, pola.length).setValues([pola]);
  return wiersz;
}

function sprawdz_(d) {
  var imie = /^[\p{L}\p{M}][\p{L}\p{M} .'’\-]{2,79}$/u; // bez cyfr i linków
  var z = {
    uczestnik: czysty_(d.uczestnik), opiekun: czysty_(d.opiekun),
    telefon: czysty_(d.telefon), email: czysty_(d.email), wiek: Number(d.wiek),
    style: (Array.isArray(d.style) ? d.style : [])
      .filter(function (s, i, a) { return Object.prototype.hasOwnProperty.call(STYLE, s) && a.indexOf(s) === i; })
      .map(function (s) { return STYLE[s]; }),
  };
  // Formularz dla dorosłych: bez wieku, stylów i opiekuna.
  z.dorosly = d.forma === 'adult';
  if (z.dorosly) {
    z.wiek = '';
    z.oswiadczenia = (Array.isArray(d.oswiadczenia) ? d.oswiadczenia : []).slice(0, 5)
      .map(function (o) { return czysty_(o).slice(0, 100) + ': TAK'; }).join('; ');
  }
  var cyfry = z.telefon.replace(/\D/g, '').length;
  var ok = imie.test(z.uczestnik)
    && (z.dorosly || (imie.test(z.opiekun) && z.wiek % 1 === 0 && z.wiek >= 1 && z.wiek <= 99))
    && /^\+?[\d ()\-]+$/.test(z.telefon) && cyfry >= 9 && cyfry <= 15
    && z.email.length <= 120 && /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(z.email)
    && d.zgoda === true;
  return ok ? z : null;
}

function potwierdzenie_(z, zgl, en) {
  var style = zgl.style.join(', ') || '–';
  var tresc = en
    ? ['Hello,', '', 'We have registered ' + zgl.uczestnik + (zgl.dorosly ? '' : ' (age ' + zgl.wiek + ')') + ' for:', z.nazwa, z.info, '',
      'If you need to cancel, please reply to this e-mail so that we can offer the place to someone else.', '',
      'Morska Baza Szkoleniowa Mechelinki']
    : ['Dzień dobry,', '', 'potwierdzamy zapis na zajęcia:', z.nazwa, z.info, '',
      'Uczestnik: ' + zgl.uczestnik].concat(zgl.dorosly ? [] : ['Wiek: ' + zgl.wiek, 'Style pływania: ' + style], ['',
      'W razie rezygnacji prosimy odpisać na tę wiadomość, zwolnimy miejsce dla kolejnej osoby.', '',
      'Morska Baza Szkoleniowa Mechelinki']);
  return mail_(zgl.email, (en ? 'Registration confirmed: ' : 'Potwierdzenie zapisu: ') + z.nazwa, tresc, z.organizator);
}

function powiadomienie_(z, zgl, wolne, arkusz) {
  if (!z.organizator) return;
  mail_(z.organizator, 'Nowy zapis: ' + zgl.uczestnik + ' (wolnych miejsc: ' + wolne + ')', [
    z.nazwa, ''].concat(zgl.dorosly
    ? ['Uczestnik: ' + zgl.uczestnik, zgl.oswiadczenia]
    : ['Uczestnik: ' + zgl.uczestnik + ', wiek ' + zgl.wiek,
      'Style: ' + (zgl.style.join(', ') || 'nie zaznaczono'), 'Rodzic / opiekun: ' + zgl.opiekun], [
    'Telefon: ' + zgl.telefon, 'E-mail: ' + zgl.email, '',
    'Wolnych miejsc: ' + wolne + ' z ' + z.limit,
    'Lista: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '#gid=' + arkusz.getSheetId()]), zgl.email);
}

function mail_(do_, temat, linie, odpowiedz) {
  try {
    var m = { to: do_, subject: temat, body: linie.join('\n'), name: 'MBSM – zapisy' };
    if (odpowiedz) m.replyTo = odpowiedz;
    MailApp.sendEmail(m);
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
}

function czysty_(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
function norm_(v) { return czysty_(v).toLowerCase(); }
/** Apostrof na początku: arkusz traktuje wartość jako tekst (telefon z „+”, żadnych formuł). */
function tekst_(v) { return "'" + v; }
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
