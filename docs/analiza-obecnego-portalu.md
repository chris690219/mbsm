# Analiza obecnego portalu mbsm.org.pl

Dec 21, 2026 · @Ticada

Źródło: odczyt stron Start, Aktualności, Co robimy, Kalendarz, Galeria, O nas, Kontakt. Część kopii pochodzi z cache (październik–grudzień 2026). **\[D\]** = mój domysł, do potwierdzenia. Pomiarów wydajności i testu na telefonie nie zrobiłem (brak bezpośredniego dostępu do serwera z mojego środowiska).

## 1. Podsumowanie

- Treści merytorycznej jest dużo (projekty od 2017, ok. 34 wpisy, 9 albumów, sprawozdania 2020–2025), ale jest rozproszona i w dużej części nieaktualna.
- Strona główna pokazuje stare wpisy (2021–2022), liczniki z wartością 0 i zepsute odliczanie, choć w Aktualnościach są świeże wpisy z 2026.
- Wpisy z 2026 nie mają własnych adresów URL. Nie da się ich podlinkować na Facebooku ani znaleźć w Google. To kluczowe dla celu „post → FB”.
- Brakuje oferty z zapisami, formularza kontaktowego i sekcji „Wesprzyj”.
- Technologia: WordPress + motyw Futurio + Elementor 4.4.3 + wtyczka kalendarza (prawdopodobnie The Events Calendar).

## 2. Obecna struktura

| Menu | URL | Co zawiera | Stan |
| --- | --- | --- | --- |
| Home | / | Wstęp, szkolenia, pływanie, AQUATHERAPY, liczniki, odliczanie „Aktywni Lokalnie”, Cassubia Active, działalność, 3 aktualności, partnerzy, mapa | Liczniki = 0, odliczanie pokazuje tylko „Dni”, partnerzy bez nazw, aktualności z 2021–2022 |
| Aktualności | /aktualnosci-2/ | 14 wpisów 2026 (bez linków) + 20 kart archiwalnych 2020–2022, „Załaduj więcej” | Brak wpisów 2023–2025 na liście, zdublowany wpis „KLUB” |
| Co robimy | /projekty/ | Jedna długa strona: programy cykliczne i wydarzenia 2017–2023 | Kończy się na styczniu 2023, puste i ucięte akapity |
| Galeria | /galeria/ | 9 albumów, ok. 151 zdjęć na jednej stronie | Brak podpisów i opisów, jeden album bez nagłówka |
| Kontakt | /contact/ | Adres bazy, adres korespondencyjny, telefon, e-mail, NIP/KRS/konto, mapa | Brak formularza i godzin, adres 34 vs mapa 28 |
| Kalendarz | /kalendarz/ | Widok miesiąca + lista | „Znaleziono 35 wydarzeń”, a widać 3 zakończone. Brak nadchodzących |
| O nas | /o-nas/ | Zarząd, misja, obszary, partnerzy, statut, sprawozdania | Zdublowane sprawozdania 2020 i 2023, ogólniki bez liczb |

Pozostałe URL-e wpisów są w trzech różnych prefiksach: /ogloszenia/, /aktualnosci/, /morsowanie/ (np. /ogloszenia/850/).

## 3. Grupy odbiorców

1. Rodzice dzieci i młodzieży z niepełnosprawnościami (AQUATHERAPY, Cassubia Active, Aktywna Integracja Wodna).
2. Dzieci i młodzież z gminy Kosakowo (Kurs Młodszego Ratownika, KLUB Sportowe Ratownictwo Wodne, Morska Służba).
3. Dorośli kursanci: pierwsza pomoc BLS/KPP, nurkowanie OWD SSI, pływanie.
4. Seniorzy (zajęcia pływackie, „Seniorzy – bezpieczni w sieci”).
5. Morsy (Mechelińskie Morsy, niedziele od października do kwietnia).
6. Służby mundurowe, weterani, ratownicy (ON DUTY, spływy weteranów, ochrona ludności).
7. Gmina, grantodawcy, sponsorzy, partnerzy: potrzebują dokumentów, efektów, logotypów.
8. Lokalna społeczność i turyści (Rescue Eco Patrol, pikniki, WOŚP).
9. **\[D\]** Wolontariusze i potencjalni członkowie stowarzyszenia.

## 4. Problemy

### Treść

- Strona „Co robimy” nieaktualizowana od stycznia 2023.
- Na stronie głównej liczniki przeszkolonych osób pokazują 0, a odliczanie do „Aktywni Lokalnie” nie działa (projekt już się odbył w sierpniu 2026).
- Sekcja „Partnerzy” na starcie bez nazw (tylko grafika).
- Adres: treść podaje Nadmorska 34, mapa Google Nadmorska 28.
- W „Co robimy” jest zdanie „W tym dniu zamordowało 33 osoby”. **\[D\]** To literówka od „zamorsowało”, ale brzmi fatalnie i trzeba ją poprawić od razu, jeszcze na starej stronie.
- Literówki: „zoorganizowało”, „zakończyń”, „Galii Nagród”, „Seri”.
- Mieszanka języków: „Home”, /contact/, slug /aktualnosci-2/.
- Ten sam zdjęcie przy kilku różnych projektach. Brak informacji o finansowaniu przy większości projektów.
- Stopka „Projekt na bazie Futurio WordPress Theme”.

### UX

- Brak oferty w formie „dla kogo / kiedy / gdzie / ile kosztuje / jak się zapisać”. Informacje o zajęciach są rozrzucone po wpisach.
- Brak formularza kontaktowego i zapisów. Jedyny kontakt to prywatny e-mail prezesa i telefon.
- Brak strony „Wesprzyj” (darowizny, sponsoring). Numer konta jest tylko w Kontakcie i O nas.
- Projekty nie mają własnych podstron, więc nie da się powiązać projektu z wpisami, galerią i sprawozdaniem.
- Kalendarz pusty i niespójny, co podważa zaufanie.
- Galeria: 151 zdjęć na jednej stronie, albumy niepołączone z projektami.

### Dostępność

- Obrazy z alt="default" lub pustym altem. Galeria bez podpisów.
- Brak deklaracji dostępności. **\[D\]** Przy projektach finansowanych ze środków publicznych może być wymagana.
- Grupy docelowe to m.in. osoby z niepełnosprawnościami i seniorzy, więc dostępność (kontrast, wielkość czcionki, nawigacja klawiaturą) powinna być priorytetem.

### Wydajność i mobile (bez pomiaru)

- **\[D\]** Elementor + Futurio + kalendarz + Google Fonts ładują dużo CSS/JS. Typowo słaby wynik PageSpeed na telefonie.
- **\[D\]** Zdjęcia w wersjach „-scaled” (ok. 2560 px) bez nowoczesnych formatów (WebP/AVIF). Galeria ładuje 151 zdjęć naraz.
- Nie zweryfikowałem renderowania na telefonie i tablecie.

### Prawne i bezpieczeństwo

- **\[D\]** Google Fonts i mapa Google ładowane z zewnątrz przed zgodą: ryzyko RODO.
- Polityka prywatności podlinkowana bez widocznego adresu.
- WordPress z wtyczkami na własnym serwerze wymaga stałych aktualizacji. Nowa strona statyczna usuwa ten problem.

## 5. Proponowana architektura informacji

```
Start
Oferta
  Szkolenia: Pierwsza pomoc (BLS/KPP) · Kurs Młodszego Ratownika WOPR · Nurkowanie OWD
  Zajęcia wodne: Pływanie dzieci i dorośli · AQUATHERAPY dla osób z niepełnosprawnościami · Seniorzy
  Morsowanie
Projekty
  Bieżące: KLUB · Cassubia Active · Aktywna Integracja Wodna · Warsztaty pierwszej pomocy · Rescue Eco Patrol
  Archiwum (2017–2025)
Aktualności   (każdy wpis = osobny URL, tag projektu/oferty)
Kalendarz
Galeria       (albumy przypięte do projektów i wpisów)
O nas
  Misja i historia · Zarząd i zespół · Partnerzy · Dokumenty (statut, sprawozdania, ochrona ludności)
Wesprzyj      (darowizna, sponsoring, wolontariat)
Kontakt       (formularz, mapa, dane rejestrowe)
Stopka: polityka prywatności · deklaracja dostępności · Facebook · YouTube
```

**Strona główna:** krótki opis + 3 przyciski (Zapisz się / Projekty / Wesprzyj), najbliższe wydarzenia, 3 najnowsze wpisy, liczby z prawdziwymi danymi, logotypy partnerów, kontakt.

**Model treści (pod publikację przez Claude i FB):**

- Wpis: tytuł, data, lead (1–2 zdania, idzie na FB), treść, zdjęcia z altem, powiązany projekt, tagi, flaga „publikuj na FB”.
- Projekt: nazwa, okres, dla kogo, finansowanie, partnerzy, efekty, galeria, powiązane wpisy.
- Oferta: dla kogo, termin, miejsce, cena, zapisy.
- Wydarzenie: data, godzina, miejsce, opis, link do zapisu.

**Migracja:** przenieść wpisy 2020–2026 z nowymi adresami i przekierowaniami 301 ze starych URL-i (żeby nie stracić pozycji w Google). Treść „Co robimy” rozbić na karty projektów.

## 6. Pytania do Ciebie

1. Adres bazy: **Nadmorska 36**, 81-198 Mechelinki (obie wersje na starej stronie, 34 i 28, są błędne).
2. Oferta bez cen i zapisów online. Wystarczy kontakt, bo zajęcia są zwykle bezpłatne dla uczestników (finansowane z grantów). Na kartach oferty zamiast ceny: „bezpłatne, projekt finansowany przez …”.
3. MBSM ma status **OPP**. Strona „Wesprzyj” dostaje sekcję 1,5% podatku z numerem KRS.
4. Strona ma być **dwujęzyczna: polska i angielska**.
5. Archiwum przenosimy w całości, z możliwością usunięcia nieaktualnych wpisów po weryfikacji.
6. Na razie publikuje tylko jedna osoba.
