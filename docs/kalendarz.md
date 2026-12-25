# Kalendarz – jak dodać wydarzenie

Wydarzenie = plik Markdown w `src/content/events/pl/` (i opcjonalnie `en/`, ten sam `key`).
Adres: `/kalendarz/<url>/` (EN `/en/calendar/<url>/`), plik do kalendarza: `/kalendarz/<url>.ics`.
Cały kalendarz do subskrypcji: `/kalendarz/mbsm.ics`.

## Pola

```yaml
---
lang: pl
key: morsowanie-mikolajkowe-2026      # wspólny dla PL i EN
url: morsowanie-mikolajkowe-2026      # końcówka adresu
title: "Morsowanie mikołajkowe"
start: 2026-12-06T11:00:00+01:00      # data + godzina + strefa (+01:00 zima, +02:00 lato)
end: 2026-12-06T13:00:00+01:00        # opcjonalnie; wielodniowe: ostatni dzień i godzina
allDay: false                         # true = cały dzień (wtedy start: 2026-12-06)
repeat:                               # opcjonalnie: powtarzanie co tydzień
  freq: weekly
  until: 2027-04-25
color: navy                           # opcjonalnie: kolor w kalendarzu (patrz niżej)
place: "Plaża w Mechelinkach"         # nazwa miejsca (widoczna w kalendarzu)
address: "ul. Nadmorska 36, 81-198 Mechelinki"   # opcjonalnie: adres do mapy i kalendarza
summary: "1–2 zdania: co, dla kogo, co zabrać."
link: "https://…"                     # opcjonalnie: zapisy / szczegóły u partnera
signup: true                          # opcjonalnie: przycisk „Zapisz się” i formularz (docs/zapisy.md)
tags: ["Morsowanie"]                  # łączą z albumami galerii (patrz docs/galeria.md)
project: cassubia-active              # opcjonalnie
album: 2026-12-morsowanie             # opcjonalnie: album wprost
---
Dłuższy opis (opcjonalnie).
```

## Kolory
Pole `color` (ustaw to samo w pliku PL i EN):
- `green` (zielony): zajęcia dla seniorów
- `blue` (niebieski): zajęcia basenowe
- `pink` (różowy): Aqua Fit
- `navy` (granatowy): pozostałe, gdy pola brak

Nowy kolor: dopisz go w `src/content.config.ts` i w stylach `src/views/Calendar.astro` (`.ev-…`). Biały tekst musi mieć na nim kontrast co najmniej 4,5:1.

## „Dodaj do kalendarza” w innych miejscach
- Strona wydarzenia: przycisk „Dodaj do kalendarza” (Google + plik .ics dla Apple/Outlook).
- Wpis w Aktualnościach: dodaj `event: <key wydarzenia>` (albo nadaj wpisowi ten sam `key` co wydarzeniu) – nad treścią pojawi się ramka z datą, miejscem i tym samym przyciskiem, a na kafelku wpisu (Aktualności, strona główna) link 📅 z datą do strony wydarzenia.
- „Kalendarz” jest w głównym menu.

## Przykładowy prompt
> Dodaj wydarzenie: Morsowanie mikołajkowe, 6.12.2026 11:00–13:00, plaża w Mechelinkach, dla wszystkich, zabierz czapkę Mikołaja. Dodaj też wpis z zapowiedzią.

Claude tworzy plik wydarzenia (PL i EN), ewentualnie wpis z `event:`, `npm run build`, PR.
