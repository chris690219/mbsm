# Zapisy na zajęcia

Przycisk „Zapisz się” → formularz na stronie → prywatny Arkusz Google. Skrypt w arkuszu liczy miejsca, zamyka zapisy po zapełnieniu, wysyła potwierdzenie uczestnikowi (lub rodzicowi) i powiadomienie organizatorowi. Nie zależy od hostingu strony.

**Repozytorium jest publiczne: nigdy nie wgrywaj tu listy zgłoszeń ani linku do arkusza.**

## Codzienna obsługa (w arkuszu)
Zakładka **Ustawienia**:
- **Liczba miejsc** – Twój limit. Puste lub 0 = zapisy zamknięte. Zmiana działa od razu, bez budowania strony.
- **Zapisy otwarte** – TAK / NIE.
- **Informacje do e-maila** – termin i miejsce w potwierdzeniu.
- **E-mail organizatora** – tu przychodzą powiadomienia i odpowiedzi uczestników.

**Każde wydarzenie ma własną zakładkę** z listą uczestników, np. „Zapisy – Warsztaty „Seniorzy – bezpieczni w sieci””. Skrypt zakłada ją sam przy pierwszym zapisie. Możesz zmienić nazwę zakładki, kolejność kolumn i dodać własne kolumny. Nie zmieniaj nagłówków w pierwszym wierszu. Skasowanie zakładki kasuje zapisy i zwalnia wszystkie miejsca.

Ktoś zrezygnował → w kolumnie Status wybierz **Rezygnacja**, miejsce zwalnia się samo. Telefony formularz zapisuje zawsze jako `+48 500 600 700`.

Jeden zapis = jedno miejsce na cały cykl zajęć (nie na pojedynczy wtorek).

## Pierwsza konfiguracja (raz, na komputerze, ok. 10 minut)
1. Zaloguj się na konto Google stowarzyszenia (biuro@mbsm.org.pl), otwórz https://sheets.new i nazwij arkusz, np. „Projekt Klub”. Nikomu go nie udostępniaj publicznie.
2. **Rozszerzenia → Apps Script**. Usuń przykładowy kod, wklej całość z `integrations/zapisy/Kod.gs`, zapisz.
3. Na górze wybierz funkcję `konfiguracja` i kliknij **Uruchom**. Zaakceptuj uprawnienia (arkusz i wysyłka e-maili). Przy ostrzeżeniu „Google nie zweryfikował tej aplikacji”: **Zaawansowane → Przejdź do…** (to Twój własny skrypt). Na adres organizatora przyjdzie próbny e-mail. Błąd „to konto Google nie może wysyłać e-maili” oznacza konto bez Gmaila: załóż arkusz na zwykłym koncie @gmail.com, a adres organizatora zostaw bez zmian.
4. W zakładce **Ustawienia** sprawdź **liczbę miejsc** (domyślnie 4).
5. W Apps Script: **Wdróż → Nowe wdrożenie → Aplikacja internetowa**. Wykonaj jako: **Ja**. Kto ma dostęp: **Wszyscy** (nie „Wszyscy z kontem Google”). **Wdróż**.
6. Skopiuj adres kończący się na `/exec` i podaj go Claude. Trafi do `signupUrl` w `src/site.ts`.

„Wszyscy” oznacza tylko, że każdy może wysłać formularz i zobaczyć liczbę wolnych miejsc. Lista zgłoszeń pozostaje prywatna.

Zmiana kodu skryptu: **Wdróż → Zarządzaj wdrożeniami → Edytuj → Wersja: Nowa wersja**. Adres zostaje ten sam.

### Przejście ze wspólnej zakładki „Zgłoszenia” (skrypt sprzed 25.12.2026)
Po wklejeniu kodu uruchom `konfiguracja` i wdróż nową wersję (kolejność dowolna). Zapisy razem ze statusami zostaną skopiowane do zakładek wydarzeń, a w „Zgłoszeniach” przy każdym pojawi się „Przeniesione do zakładki”. Oznaczone wiersze już się nie liczą, statusy zmieniaj w nowych zakładkach. Zapisy, które w międzyczasie przyjęła stara wersja, skrypt przeniesie przy następnym zapisie lub uruchomieniu. Zakładkę „Zgłoszenia” można skasować, gdy wszystkie wiersze są oznaczone i nowa wersja jest wdrożona.

## Zapisy na inne zajęcia
1. W pliku wydarzenia (PL i EN) dodaj `signup: true` i opcjonalnie `signupNote: "…"` (dopisek do komunikatu po udanym zapisie).
2. W zakładce **Ustawienia** dopisz wiersz; „Kod zajęć” = `key` wydarzenia.

### Zajęcia dla dorosłych (np. warsztaty dla seniorów)
W pliku wydarzenia dodaj też `signupForm: adult`. Formularz pyta wtedy o imię i nazwisko, telefon i e-mail (wszystko wymagane). Opcjonalnie: `signupConfirm: ["Mam ukończone 55 lat"]` (pola, które trzeba zaznaczyć), `signupFor: "…"` (dla kogo, nad formularzem), `signupPhone: "+48 …"` (telefon do zapisów inny niż ogólny).

## Limity
Darmowe konto Gmail wysyła do 100 e-maili na dobę, a jeden zapis to 2 e-maile, czyli ok. 50 zapisów dziennie. Po przekroczeniu zgłoszenia nadal się zapisują, tylko w kolumnie „E-mail z potwierdzeniem” jest „NIE WYSŁANO”.

## Podgląd lokalny
`PUBLIC_SIGNUP_URL=<adres /exec> npm run build`. Zmienna zastępuje adres z `src/site.ts`. Przy pustym adresie przycisk i formularz się nie pokazują.
