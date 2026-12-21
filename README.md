# MBSM – nowy portal

Nowa strona Stowarzyszenia Morska Baza Szkoleniowa Mechelinki, zastępująca https://mbsm.org.pl.
Strona statyczna w [Astro](https://astro.build), polski i angielski, hostowana na serwerze stowarzyszenia.

## Uruchomienie

```bash
npm install
npm run dev      # podgląd na http://localhost:4321
npm run build    # gotowa strona w dist/
```

Wymaga Node.js 22 (wersja w `.nvmrc`).

## Struktura

- `src/content/` – treści w Markdown: `posts` (aktualności), `projects`, `offer` (szkolenia i zajęcia), `events` (kalendarz). Każda w `pl/` i `en/`.
- `src/views/` – szablony stron, wspólne dla obu języków. `src/pages/` – adresy URL (cienkie pliki).
- `src/i18n/ui.ts` – teksty interfejsu, menu i adresy sekcji w obu językach.
- `src/site.ts` – dane stowarzyszenia (adres, KRS, konto, partnerzy).
- `deploy/` – przykładowa konfiguracja nginx z przekierowaniami ze starej strony.
- `.github/workflows/deploy.yml` – build przy każdym PR, wdrożenie na serwer po merge do `main`.
- `.github/workflows/pages.yml` – tymczasowa wersja testowa na https://chris690219.github.io/mbsm/.

## Dokumenty

- [CLAUDE.md](CLAUDE.md) – wymagania i ustalenia
- [docs/dodawanie-wpisow.md](docs/dodawanie-wpisow.md) – jak dodać wpis
- [docs/analiza-obecnego-portalu.md](docs/analiza-obecnego-portalu.md) – analiza starej strony
- [docs/design/strona-glowna.png](docs/design/strona-glowna.png) – projekt strony głównej
