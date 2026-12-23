# Dodawanie wpisów (instrukcja dla Claude i ludzi)

Każdy wpis to dwa pliki Markdown: polski i angielski.

## Pliki

```
src/content/posts/pl/RRRR-MM-DD-krotki-adres.md
src/content/posts/en/RRRR-MM-DD-short-address.md
src/assets/posts/RRRR-MM-DD-krotki-adres/   ← zdjęcia (jpg/png/webp)
```

## Nagłówek wpisu (frontmatter)

```yaml
---
lang: pl                        # pl albo en
key: klub-project-launched      # ten sam w PL i EN – łączy tłumaczenia
url: wystartowal-projekt-klub   # końcówka adresu: /aktualnosci/<url>/ (EN: /en/news/<url>/)
title: "Wystartował projekt „KLUB”"
date: 2026-10-31
lead: "1–2 zdania. Idą na listę wpisów, do Google i na Facebooka."
cover: ../../../assets/posts/2026-10-31-wystartowal-projekt-klub/okladka.jpg   # opcjonalnie
coverAlt: "Dzieci w kamizelkach ratunkowych na plaży w Mechelinkach"         # wymagany, gdy jest cover
project: klub                   # opcjonalnie: `key` projektu z src/content/projects/
album: 2026-10-klub            # opcjonalnie: album z galerii (patrz docs/galeria.md)
event: aktywni-lokalnie        # opcjonalnie: wydarzenie z kalendarza – ramka „Dodaj do kalendarza” (docs/kalendarz.md)
facebook: true                  # true = opublikuj na Facebooku po wdrożeniu
draft: false                    # true = widoczny tylko lokalnie
---
```

Pod nagłówkiem zwykły Markdown: akapity, `## Śródtytuły`, listy, `![opis](../../../assets/posts/.../zdjecie.jpg)`.

## Zrealizowane projekty (strona „Nasze projekty”)
Lista „Zrealizowane projekty” powstaje sama z wpisów z tagiem `Kronika` (od najnowszych, z podziałem na lata): zdjęcie z `cover`, opis to treść wpisu.
Aby dodać projekt: utwórz wpis PL i EN z `tags: ["Kronika"]` (tag ten sam w obu językach) i `cover`. Gdy znany jest tylko miesiąc, ustaw `date` na 1. dzień miesiąca i dodaj `period: "Sierpień 2021"` (EN: `"August 2021"`).

Projekt z `src/content/projects/`, który się zakończył: ustaw `status: archived`, `period: "2020–2021"` i `endYear: 2021`. Zniknie z bieżących i ze strony głównej, a pojawi się na początku tego roku w „Zrealizowanych projektach”.

## Zasady
- Każde zdjęcie ma opis (alt) mówiący, co na nim widać. To wymóg dostępności.
- `url` małymi literami, bez polskich znaków, słowa łączone myślnikiem.
- Lead krótki (do 300 znaków) i konkretny.
- Wersja EN może być krótsza, ale musi mieć ten sam `key`.

## Przykładowy prompt
> Dodaj wpis: 14 grudnia odbyło się morsowanie mikołajkowe, przyszło 40 osób, dziękujemy Gminie Kosakowo. Zdjęcia w załączniku. Opublikuj na FB.

Claude tworzy oba pliki, kopiuje zdjęcia, uruchamia `npm run build` i otwiera PR (albo robi commit na `main`, gdy tak ustalimy).

## Zdjęcia z galerii pod wpisem
Wpis sam pokazuje albumy z tym samym tagiem (np. Morsowanie) lub projektem i datą ±3 dni. Szczegóły: `docs/galeria.md`.

## Inne treści
Tak samo działają: `src/content/projects/`, `src/content/offer/`, `src/content/events/`. Pola opisuje `src/content.config.ts`.
