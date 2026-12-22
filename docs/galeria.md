# Galeria – albumy i powiązanie z wpisami

Zdjęcie z albumu można przypisać też do pozycji oferty (Szkolenia): pola `album` i `photo` (numer od 0) w `src/content/offer/`.

Album to jeden plik `src/content/gallery/<album>.md` (wspólny dla PL i EN) + zdjęcia w `src/assets/gallery/<album>/`.
Adres albumu: `/galeria/<album>/` (EN: `/en/gallery/<album>/`).

## Nazwa albumu
`RRRR-MM-<krotki-opis>`, np. `2026-12-morsowanie-mikolajkowe`. Małe litery, bez polskich znaków.

## Plik albumu

```yaml
---
title: "Morsowanie mikołajkowe"
titleEn: "St Nicholas winter swim"      # opcjonalnie
date: 2026-12-06                        # dzień wydarzenia (ważne dla powiązań!)
tags: ["Morsowanie"]                    # tematy do filtra i powiązań
project: cassubia-active                # opcjonalnie: key projektu
place: "Plaża w Mechelinkach"           # opcjonalnie
cover: 0                                # które zdjęcie jest okładką (od 0)
photos:
  - src: ../../assets/gallery/2026-12-morsowanie-mikolajkowe/01.jpg
    alt: "Grupa morsów w czapkach Mikołaja wchodzi do morza"
    altEn: "A group of winter swimmers in Santa hats walking into the sea"   # opcjonalnie
---
```

## Jak album łączy się z wpisem / wydarzeniem
Pod wpisem (i przy wydarzeniu w kalendarzu) pokazują się albumy, które:
1. mają **wspólny tag** z wpisem albo **ten sam projekt**, i
2. mają **datę w odstępie do 3 dni** od daty wpisu (dla wydarzenia: od początku do końca wydarzenia ±3 dni).

Tagi ogólne (Aktualności, Kronika, Ogłoszenia, News, Wydarzenia, Projekty) nie łączą.

Można też wskazać album wprost we wpisie lub wydarzeniu: `album: 2026-12-morsowanie-mikolajkowe` (albo listę `["a", "b"]`).

Kolejność dodawania jest dowolna: powiązania liczą się przy każdym buildzie.
Na stronie projektu widać wszystkie albumy z danym `project`. Strona albumu linkuje do powiązanych wpisów.

## Tagi (używaj tych samych nazw)
Morsowanie, Ratownictwo, Szkolenia, Pierwsza pomoc, Nurkowanie, Sporty wodne, Integracja, Seniorzy, Dzieci, Baza, Konferencje.
Nowy tag: dopisz tłumaczenie EN w `tagEn` w `src/i18n/ui.ts`.

## Zdjęcia
- Zmniejszone do max 1600 px (dłuższy bok), JPEG ~q82, **bez EXIF** (usuwa m.in. GPS).
- Nazwy `01.jpg`, `02.jpg`… w kolejności wyświetlania.
- Każde zdjęcie ma `alt` opisujący, co widać (dostępność).

## Przykładowy prompt
> Album: Morsowanie mikołajkowe, 6.12.2026, tag Morsowanie, plaża w Mechelinkach. Zdjęcia w załączniku.

Claude: zmniejsza zdjęcia, usuwa EXIF, pisze opisy alt, tworzy plik albumu, `npm run build`, PR.
Potem wpis z tagiem „Morsowanie” i datą 6–9.12 sam pokaże te zdjęcia.

## Albumy z migracji
`scripts/migrate_gallery.py` przeniósł galerię ze starej strony (10 albumów) i zrobił albumy `wpis-…` ze zdjęć
wpisów, które mają co najmniej 3 zdjęcia (`inPost` – zdjęcia są już w treści, pod wpisem jest tylko link do albumu).
Opisy alt w albumach z migracji są ogólne („… – zdjęcie 3 z 16”) – do uzupełnienia.
