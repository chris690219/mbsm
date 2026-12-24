# MBSM – nowy portal

Portal Stowarzyszenia Morska Baza Szkoleniowa Mechelinki (MBSM). Zastępuje stronę https://mbsm.org.pl (WordPress).

## Wymagania
- NIE WordPress. Nowoczesny, responsywny (telefony, tablety).
- Dwujęzyczny: polski (domyślny) i angielski.
- Posty dodawane przez prompt w Claude (np. plik Markdown w repo -> commit -> build).
- Auto/półautomatyczna publikacja postów na FB: https://www.facebook.com/MorskaBazaMechelinki
- Każdy post ma własny URL (potrzebne do linkowania na FB i SEO).
- Dostępność (WCAG) jest priorytetem: odbiorcy to m.in. osoby z niepełnosprawnościami i seniorzy.

## Ustalenia
- Adres bazy: ul. Nadmorska 36, Hangar, Boks 1, 81-198 Mechelinki (stara strona błędnie: 34 / 28).
- Korespondencja: Stanisława Lema 20A, 81-198 Suchy Dwór. KRS 0000721677, NIP 5871715213.
- MBSM ma status OPP (1,5% podatku) -> sekcja „Wesprzyj”.
- Oferta bez cen i zapisów online, tylko kontakt (zajęcia zwykle bezpłatne, finansowane z grantów). Wyjątek: zajęcia basenowe KLUB mają formularz zapisów z limitem miejsc.
- Archiwum wpisów 2020–2026 przenosimy całe, z możliwością usunięcia nieaktualnych po weryfikacji. Stare URL-e -> przekierowania 301.

## Technologia
- Astro 7 (strona statyczna), treści w Markdown (content collections, `src/content.config.ts`).
- Hosting: własny serwer stowarzyszenia (nginx), wdrożenie przez GitHub Actions + rsync (`.github/workflows/deploy.yml`).
- Czcionki lokalnie z @fontsource (Nunito, Kaushan Script) – żadnych zewnętrznych CDN (RODO).
- Wygląd według `docs/design/strona-glowna.png`.

## Konwencje
- Treść PL i EN to osobne pliki w `pl/` i `en/`, połączone polem `key`. Adres strony z pola `url` (nie `slug`).
- Nowe teksty interfejsu dodawaj do `src/i18n/ui.ts` w obu językach.
- Dane organizacji tylko w `src/site.ts`.
- Linki wewnętrzne zawsze przez `route()` lub `asset()` z `src/i18n/ui.ts` (obsługa prefiksu, np. /mbsm/ na GitHub Pages).
- Przed commitem: `npm run build` musi przejść.
- Wpisy: patrz `docs/dodawanie-wpisow.md`. Galeria (albumy, tagi, powiązania z wpisami): `docs/galeria.md`. Kalendarz (pola wydarzenia, „Dodaj do kalendarza”): `docs/kalendarz.md`.

## Dokumenty
- docs/analiza-obecnego-portalu.md – analiza starej strony i proponowana architektura informacji.
- docs/dodawanie-wpisow.md – jak dodać wpis.
- docs/galeria.md – jak dodać album i jak łączy się z wpisami/wydarzeniami.
- docs/dokumenty-i-referencje.md – jak dodać sprawozdanie lub referencje (foldery na stronie „O nas”).
- docs/kalendarz.md – jak dodać wydarzenie (pola, powtarzanie, .ics).
- docs/zapisy.md – formularz zapisów na zajęcia (Arkusz Google + Apps Script, limit miejsc).

## Język
Treści i komunikacja po polsku. Konkretnie, bez lania wody.
