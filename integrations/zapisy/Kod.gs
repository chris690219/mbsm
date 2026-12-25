/**
 * Zapisy na zajęcia MBSM – skrypt przypięty do prywatnego Arkusza Google.
 * Instalacja krok po kroku: docs/zapisy.md.
 *
 * Strona pyta o wolne miejsca (doGet) i wysyła zgłoszenia (doPost).
 * Na zewnątrz wychodzi tylko liczba miejsc, nigdy dane uczestników.
 */
var USTAWIENIA = 'Ustawienia';
var ZGLOSZENIA = 'Zgłoszenia';
var STYLE = { kraul: 'kraul', zabka: 'żabka', grzbiet: 'grzbiet', delfin: 'delfin' };
var ZAPISANY = 'Zapisany';
var REZYGNACJA = 'Rezygnacja';

/** Uruchom raz po wklejeniu skryptu: tworzy zakładki. Istniejących danych nie rusza. */
function konfiguracja() {
  var plik = SpreadsheetApp.getActiveSpreadsheet();
  if (!plik.getSheetByName(USTAWIENIA)) {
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
  if (!plik.getSheetByName(ZGLOSZENIA)) {
    var z = plik.insertSheet(ZGLOSZENIA);
    z.getRange(1, 1, 1, 11).setValues([[
      'Data zgłoszenia', 'Kod zajęć', 'Uczestnik', 'Wiek', 'Style pływania', 'Rodzic / opiekun',
      'Telefon', 'E-mail', 'Zgoda', 'Status', 'E-mail z potwierdzeniem']]);
    z.getRange('J2:J1000').setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList([ZAPISANY, REZYGNACJA], true).build());
    z.setFrozenRows(1);
  }
  SpreadsheetApp.flush();

  // Próba poczty: konto Google bez Gmaila (np. adres we własnej domenie) nie może wysyłać e-maili ze skryptu.
  var organizator = String(plik.getSheetByName(USTAWIENIA).getRange('F2').getValue()).trim();
  if (!mail_(organizator, 'Zapisy MBSM: poczta działa', ['To próbna wiadomość ze skryptu zapisów. Potwierdzenia dla rodziców będą wysyłane z tego konta.'])) {
    throw new Error('Arkusz jest gotowy, ale to konto Google nie może wysyłać e-maili. Napisz o tym Claude.');
  }
  console.log('Gotowe. Próbny e-mail wysłany na ' + organizator + '.');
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
  var arkusz = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ZGLOSZENIA);
  // Blokada: dwa zgłoszenia naraz nie zajmą tego samego ostatniego miejsca.
  var blokada = LockService.getScriptLock();
  if (!blokada.tryLock(20000)) return json_({ ok: false, error: 'busy' });
  try {
    z = zajecia_(d.zajecia);
    if (!z || !z.otwarte) return json_({ ok: false, error: 'closed' });
    var zapisani = aktywne_(z.kod);
    var powtorka = zapisani.some(function (r) {
      return norm_(r[2]) === norm_(zgl.uczestnik)
        && (zgl.email ? norm_(r[7]) === norm_(zgl.email) : norm_(r[6]) === norm_(zgl.telefon));
    });
    if (powtorka) return json_({ ok: false, error: 'duplicate' });
    if (zapisani.length >= z.limit) return json_({ ok: false, error: 'full' });
    wiersz = arkusz.getLastRow() + 1;
    arkusz.getRange(wiersz, 1, 1, 11).setValues([[
      new Date(), z.kod, tekst_(zgl.uczestnik), zgl.wiek, zgl.dorosly ? '' : zgl.style.join(', ') || 'nie zaznaczono',
      tekst_(zgl.dorosly ? zgl.oswiadczenia : zgl.opiekun), tekst_(zgl.telefon), tekst_(zgl.email), 'TAK', ZAPISANY, '']]);
    SpreadsheetApp.flush();
    wolne = z.limit - zapisani.length - 1;
  } finally {
    blokada.releaseLock();
  }

  // Zgłoszenie jest już zapisane: błąd poczty nie może go cofnąć.
  var wyslano = zgl.email ? potwierdzenie_(z, zgl, d.lang === 'en') : false;
  arkusz.getRange(wiersz, 11).setValue(wyslano ? 'wysłany' : zgl.email ? 'NIE WYSŁANO' : 'brak e-maila');
  powiadomienie_(z, zgl, wolne);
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
  var wiersze = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ZGLOSZENIA).getDataRange().getValues();
  return wiersze.slice(1).filter(function (r) {
    return String(r[1]).trim() === kod && norm_(r[9]) !== norm_(REZYGNACJA);
  });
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
  // Formularz dla dorosłych: bez wieku, stylów i opiekuna; e-mail nieobowiązkowy.
  z.dorosly = d.forma === 'adult';
  if (z.dorosly) {
    z.wiek = '';
    z.oswiadczenia = (Array.isArray(d.oswiadczenia) ? d.oswiadczenia : []).slice(0, 5)
      .map(function (o) { return czysty_(o).slice(0, 100) + ': TAK'; }).join('; ');
    if (d.bezEmaila === true) z.email = '';
  }
  var cyfry = z.telefon.replace(/\D/g, '').length;
  var ok = imie.test(z.uczestnik)
    && (z.dorosly || (imie.test(z.opiekun) && z.wiek % 1 === 0 && z.wiek >= 1 && z.wiek <= 99))
    && /^\+?[\d ()\-]+$/.test(z.telefon) && cyfry >= 9 && cyfry <= 15
    && ((z.dorosly && !z.email)
      || (z.email.length <= 120 && /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(z.email)))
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

function powiadomienie_(z, zgl, wolne) {
  if (!z.organizator) return;
  mail_(z.organizator, 'Nowy zapis: ' + zgl.uczestnik + ' (wolnych miejsc: ' + wolne + ')', [
    z.nazwa, ''].concat(zgl.dorosly
    ? ['Uczestnik: ' + zgl.uczestnik, zgl.oswiadczenia]
    : ['Uczestnik: ' + zgl.uczestnik + ', wiek ' + zgl.wiek,
      'Style: ' + (zgl.style.join(', ') || 'nie zaznaczono'), 'Rodzic / opiekun: ' + zgl.opiekun], [
    'Telefon: ' + zgl.telefon, 'E-mail: ' + (zgl.email || 'brak'), '',
    'Wolnych miejsc: ' + wolne + ' z ' + z.limit,
    'Lista: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()]), zgl.email);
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
