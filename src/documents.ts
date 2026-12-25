import type { ImageMetadata } from 'astro';
import refSzkolaKosakowo from './assets/references/2026-11-szkola-podstawowa-kosakowo.jpg';
import refGops from './assets/references/2026-12-gops-kosakowo.jpg';
import refSad from './assets/references/2026-12-sad-rejonowy-gdansk-polnoc.jpg';
import refKlub from './assets/references/2026-08-klub-samopomocy-kosakowo.jpg';
import refSpadochroniarze from './assets/references/2026-08-07-zwiazek-polskich-spadochroniarzy.jpg';
import refOnDuty2026 from './assets/references/2026-05-lifeguard-gdynia-on-duty.jpg';
import refFormozaBorek from './assets/references/2025-10-18-jw-formoza.jpg';
import refFormozaMbsm from './assets/references/2025-10-04-jw-formoza.jpg';
import refOnDuty2024 from './assets/references/2024-lifeguard-gdynia-on-duty.jpg';
import refGrom from './assets/references/2022-05-10-sprzymierzeni-z-grom.jpg';
import refOnDuty2022 from './assets/references/2022-05-lifeguard-gdynia-on-duty.jpg';
import refNagrodaWojta from './assets/references/2022-03-17-nagroda-wojta-gminy-kosakowo.jpg';
import refLifeguard2020 from './assets/references/2020-lifeguard-gdynia.jpg';
import refK38Mbsm from './assets/references/2026-09-k38-poland-summit-mbsm.jpg';
import refK38Borek from './assets/references/2026-09-k38-poland-summit-sebastian-borek.jpg';
import refGminaMbsm from './assets/references/2026-08-gmina-kosakowo-mbsm.jpg';
import refGminaMonika from './assets/references/2026-08-gmina-kosakowo-monika-borek.jpg';
import refGminaSebastian from './assets/references/2026-08-gmina-kosakowo-sebastian-borek.jpg';
import refFrancuskiMonika from './assets/references/2021-07-wieczor-francuski-monika-borek.jpg';
import refFrancuskiSebastian from './assets/references/2021-07-wieczor-francuski-sebastian-borek.jpg';
import refCopernicus from './assets/references/2020-06-copernicus.jpg';
import refMostyList from './assets/references/2019-01-zsp-mosty-list-referencyjny.jpg';
import refMostyWarsztaty from './assets/references/2019-01-zsp-mosty-warsztaty.jpg';
import refPogorze from './assets/references/2019-01-sp-pogorze.jpg';
import refKompasDyplom from './assets/references/2020-10-kordierytowy-kompas-dyplom.jpg';
import refKompas from './assets/references/2020-10-kordierytowy-kompas.jpg';

/** Foldery na dole strony „O nas”. Jak dodać dokument: docs/dokumenty-i-referencje.md */

/** Lata sprawozdań. Plik: public/dokumenty/sprawozdanie-<rok>.pdf */
export const reportYears = [2026, 2025, 2024, 2023, 2022, 2021, 2020];

type Text = { pl: string; en: string };

/** Inne dokumenty w folderze „Sprawozdania i statut” (pod statutem). Plik: public/dokumenty/<file> */
export const officialDocuments: { file: string; date: string; label: Text }[] = [
  {
    file: 'decyzja-ochrona-ludnosci-2026.pdf',
    date: '2026-10-21',
    label: {
      pl: 'Decyzja Wójta Gminy Kosakowo o uznaniu MBSM za podmiot ochrony ludności',
      en: 'Decision of the Mayor of Kosakowo Municipality recognising MBSM as a civil protection entity',
    },
  },
];

export interface Reference {
  image: ImageMetadata;
  date: string; // RRRR-MM-DD, RRRR-MM albo RRRR (gdy nie znamy dnia lub miesiąca)
  from: Text;   // kto wystawił / nazwa wyróżnienia
  text: Text;   // cytat albo jedno zdanie opisu
  alt: Text;
  /** Drugi obraz do tej samej pozycji (np. dyplom do zdjęcia statuetki), z własnym linkiem. */
  extra?: { image: ImageMetadata; link: Text; alt: Text };
}

/** Referencje, podziękowania i wyróżnienia. Strona sama układa je po dacie, od najnowszych. */
export const references: Reference[] = [
  {
    image: refGops,
    date: '2026-12-22',
    from: { pl: 'Gminny Ośrodek Pomocy Społecznej w Kosakowie', en: 'Social Welfare Centre in Kosakowo (GOPS)' },
    text: {
      pl: '„Współpraca ze Stowarzyszeniem Morska Baza Szkoleniowa Mechelinki układa się wzorowo”.',
      en: '“Cooperation with the Mechelinki Maritime Training Base Association is exemplary.”',
    },
    alt: {
      pl: 'Skan referencji z Gminnego Ośrodka Pomocy Społecznej w Kosakowie za zajęcia dla seniorów',
      en: 'Scan of a reference letter from the Social Welfare Centre in Kosakowo for activities for seniors (in Polish)',
    },
  },
  {
    image: refSad,
    date: '2026-12-17',
    from: { pl: 'Sąd Rejonowy Gdańsk-Północ w Gdańsku', en: 'Gdańsk-Północ District Court in Gdańsk' },
    text: {
      pl: '„Szkolenie wyróżniało się wyjątkowo praktycznym charakterem, bogatym wykorzystaniem profesjonalnego sprzętu ratowniczego oraz różnorodnych symulatorów”.',
      en: '“The training stood out for its exceptionally practical character and its extensive use of professional rescue equipment and various simulators.”',
    },
    alt: {
      pl: 'Skan podziękowań od Prezesa Sądu Rejonowego Gdańsk-Północ za szkolenie z pierwszej pomocy',
      en: 'Scan of a thank-you letter from the President of the Gdańsk-Północ District Court for first aid training (in Polish)',
    },
  },
  {
    image: refSzkolaKosakowo,
    date: '2026-11-13',
    from: { pl: 'Szkoła Podstawowa w Kosakowie', en: 'Primary School in Kosakowo' },
    text: {
      pl: '„Szkolenie zostało zorganizowane w sposób profesjonalny i kompleksowy”.',
      en: '“The training was organised in a professional and comprehensive way.”',
    },
    alt: {
      pl: 'Skan referencji ze Szkoły Podstawowej w Kosakowie za szkolenie z pierwszej pomocy',
      en: 'Scan of a reference letter from the Primary School in Kosakowo for first aid training (in Polish)',
    },
  },
  {
    image: refK38Mbsm,
    date: '2026-09',
    from: {
      pl: 'K38 Poland Summit 2026',
      en: 'K38 Poland Summit 2026',
    },
    text: {
      pl: 'Certyfikat uznania dla MBSM jako wspierającego, sponsora i partnera spotkania ratowników wodnych, 25–27 września 2026.',
      en: 'Certificate of appreciation for MBSM as supporter, sponsor and partner of the water rescue summit, 25–27 September 2026.',
    },
    alt: {
      pl: 'Certyfikat uznania K38 Poland Summit 2026 dla Morskiej Bazy Szkoleniowej Mechelinki (po angielsku)',
      en: '2026 K38 Poland Summit certificate of appreciation for Morska Baza Szkoleniowa Mechelinki',
    },
  },
  {
    image: refK38Borek,
    date: '2026-09',
    from: {
      pl: 'K38 Poland Summit 2026',
      en: 'K38 Poland Summit 2026',
    },
    text: {
      pl: 'Certyfikat uznania dla Sebastiana Borka za wsparcie międzynarodowej społeczności ratownictwa wodnego.',
      en: 'Certificate of appreciation for Sebastian Borek, for supporting the international water rescue community.',
    },
    alt: {
      pl: 'Certyfikat uznania K38 Poland Summit 2026 dla Sebastiana Borka (po angielsku)',
      en: '2026 K38 Poland Summit certificate of appreciation for Sebastian Borek',
    },
  },
  {
    image: refKlub,
    date: '2026-08-21',
    from: { pl: 'Klub Samopomocy, Gmina Kosakowo', en: 'Klub Samopomocy (self-help club), Kosakowo municipality' },
    text: {
      pl: '„Dziękujemy za inspirację, wspaniałą atmosferę i życzliwe podejście, które bardzo doceniamy”.',
      en: '“Thank you for the inspiration, the wonderful atmosphere and your kind approach, which we truly appreciate.”',
    },
    alt: {
      pl: 'Podziękowania od Klubu Samopomocy ze zdjęciem grupowym uczestników zajęć',
      en: 'Thank-you certificate from Klub Samopomocy with a group photo of participants (in Polish)',
    },
  },
  {
    image: refGminaMbsm,
    date: '2026-08-21',
    from: {
      pl: 'Gmina Kosakowo',
      en: 'Kosakowo Municipality',
    },
    text: {
      pl: 'Dla stowarzyszenia MBSM „za całokształt działań podejmowanych na rzecz rozwoju polityki senioralnej oraz aktywizację środowiska senioralnego w Gminie Kosakowo”.',
      en: 'For the MBSM association, “for all the work undertaken to develop senior policy and to activate the senior community in Kosakowo Municipality.”',
    },
    alt: {
      pl: 'Podziękowanie Gminy Kosakowo dla stowarzyszenia MBSM za działania na rzecz seniorów',
      en: 'Thank-you certificate from Kosakowo Municipality for the MBSM association for work for seniors (in Polish)',
    },
  },
  {
    image: refGminaMonika,
    date: '2026-08-21',
    from: {
      pl: 'Gmina Kosakowo',
      en: 'Kosakowo Municipality',
    },
    text: {
      pl: 'Dla Moniki Borek „za całokształt działań podejmowanych na rzecz rozwoju polityki senioralnej oraz aktywizację środowiska senioralnego w Gminie Kosakowo”.',
      en: 'For Monika Borek, “for all the work undertaken to develop senior policy and to activate the senior community in Kosakowo Municipality.”',
    },
    alt: {
      pl: 'Podziękowanie Gminy Kosakowo dla Moniki Borek za działania na rzecz seniorów',
      en: 'Thank-you certificate from Kosakowo Municipality for Monika Borek for work for seniors (in Polish)',
    },
  },
  {
    image: refGminaSebastian,
    date: '2026-08-21',
    from: {
      pl: 'Gmina Kosakowo',
      en: 'Kosakowo Municipality',
    },
    text: {
      pl: 'Dla Sebastiana Borka „za całokształt działań podejmowanych na rzecz rozwoju polityki senioralnej oraz aktywizację środowiska senioralnego w Gminie Kosakowo”.',
      en: 'For Sebastian Borek, “for all the work undertaken to develop senior policy and to activate the senior community in Kosakowo Municipality.”',
    },
    alt: {
      pl: 'Podziękowanie Gminy Kosakowo dla Sebastiana Borka za działania na rzecz seniorów',
      en: 'Thank-you certificate from Kosakowo Municipality for Sebastian Borek for work for seniors (in Polish)',
    },
  },
  {
    image: refSpadochroniarze,
    date: '2026-08-07',
    from: {
      pl: 'Związek Polskich Spadochroniarzy, XII Oddział Logistyczny',
      en: 'Polish Paratroopers Association, 12th Logistics Branch',
    },
    text: {
      pl: '„Dzięki infrastrukturze na poziomie europejskim oraz wyposażeniu najwyższej klasy, ośrodek ten dorównuje najlepszym placówkom tego typu na świecie”.',
      en: '“With European-standard infrastructure and top-class equipment, this centre matches the best facilities of its kind in the world.”',
    },
    alt: {
      pl: 'List Związku Polskich Spadochroniarzy z podziękowaniem za wsparcie młodzieży i poparciem dla działalności MBSM',
      en: 'Letter from the Polish Paratroopers Association thanking MBSM for supporting young people and endorsing its work (in Polish)',
    },
  },
  {
    image: refOnDuty2026,
    date: '2026-05',
    from: {
      pl: 'Lifeguard Gdynia',
      en: 'Lifeguard Gdynia',
    },
    text: {
      pl: 'Podziękowanie dla MBSM, konferencja On Duty 2026.',
      en: 'A thank-you to MBSM, On Duty 2026 conference.',
    },
    alt: {
      pl: 'Pamiątkowa deska surfingowa z podziękowaniem od Lifeguard Gdynia, konferencja On Duty 2026',
      en: 'Commemorative surfboard with a thank-you from Lifeguard Gdynia, On Duty 2026 conference',
    },
  },
  {
    image: refFormozaBorek,
    date: '2025-10-18',
    from: {
      pl: 'Jednostka Wojskowa FORMOZA',
      en: 'FORMOZA Military Unit',
    },
    text: {
      pl: 'Dla Sebastiana Borka za uczestnictwo w Memoriale Pływackim „50 kabli na 50 lat” JW FORMOZA.',
      en: 'For Sebastian Borek, for taking part in the “50 cables for 50 years” FORMOZA Swimming Memorial.',
    },
    alt: {
      pl: 'Oprawione podziękowanie dowódcy JW FORMOZA dla Sebastiana Borka z dwoma medalami pamiątkowymi',
      en: 'Framed thank-you from the commander of the FORMOZA unit for Sebastian Borek, with two commemorative medals',
    },
  },
  {
    image: refFormozaMbsm,
    date: '2025-10-04',
    from: {
      pl: 'Jednostka Wojskowa FORMOZA',
      en: 'FORMOZA Military Unit',
    },
    text: {
      pl: '„Dzięki Państwa zaangażowaniu mogliśmy uczcić 50-lecie naszej jednostki z należnym rozmachem i szacunkiem dla tradycji”.',
      en: '“Thanks to your commitment we were able to celebrate our unit’s 50th anniversary on a fitting scale and with respect for tradition.”',
    },
    alt: {
      pl: 'Kamienna tabliczka z podziękowaniem dowódcy JW FORMOZA dla MBSM za wsparcie Memoriału Pływackiego',
      en: 'Stone plaque with a thank-you from the commander of the FORMOZA unit to MBSM for supporting the Swimming Memorial (in Polish)',
    },
  },
  {
    image: refOnDuty2024,
    date: '2024',
    from: {
      pl: 'Lifeguard Gdynia',
      en: 'Lifeguard Gdynia',
    },
    text: {
      pl: 'Podziękowanie dla MBSM, konferencja On Duty 2024.',
      en: 'A thank-you to MBSM, On Duty 2024 conference.',
    },
    alt: {
      pl: 'Pamiątkowa deska surfingowa z podziękowaniem od Lifeguard Gdynia, konferencja On Duty 2024',
      en: 'Commemorative surfboard with a thank-you from Lifeguard Gdynia, On Duty 2024 conference',
    },
  },
  {
    image: refGrom,
    date: '2022-05-10',
    from: {
      pl: 'Fundacja Sprzymierzeni z GROM',
      en: 'Sprzymierzeni z GROM Foundation',
    },
    text: {
      pl: 'Za wsparcie działań fundacji w projekcie „1047 dla Pawełka”.',
      en: 'For supporting the foundation in the “1047 dla Pawełka” project.',
    },
    alt: {
      pl: 'Drewniana tabliczka z podziękowaniem od Fundacji Sprzymierzeni z GROM',
      en: 'Wooden plaque with a thank-you from the Sprzymierzeni z GROM Foundation (in Polish)',
    },
  },
  {
    image: refOnDuty2022,
    date: '2022-05',
    from: {
      pl: 'Lifeguard Gdynia',
      en: 'Lifeguard Gdynia',
    },
    text: {
      pl: 'Podziękowanie dla MBSM, konferencja On Duty 2022.',
      en: 'A thank-you to MBSM, On Duty 2022 conference.',
    },
    alt: {
      pl: 'Pamiątkowa deska surfingowa z podziękowaniem od Lifeguard Gdynia, konferencja On Duty 2022',
      en: 'Commemorative surfboard with a thank-you from Lifeguard Gdynia, On Duty 2022 conference',
    },
  },
  {
    image: refNagrodaWojta,
    date: '2022-03-17',
    from: {
      pl: 'Nagroda Wójta Gminy Kosakowo',
      en: 'Kosakowo Mayor’s Award',
    },
    text: {
      pl: 'Nasze Stowarzyszenie podczas Gali Nagród Wójta 2022 otrzymuje nagrodę za wybitne osiągnięcia w dziedzinie sportu.',
      en: 'Our Association receives an award for outstanding achievements in sport at the 2022 Mayor’s Awards Gala.',
    },
    alt: {
      pl: 'Dyplom „Nagroda Wójta za działalność sportową” dla Morskiej Bazy Szkoleniowej Mechelinki, 2000 złotych, 17.03.2022',
      en: 'Certificate of the Mayor’s Award for sports activity for Morska Baza Szkoleniowa Mechelinki, PLN 2,000, 17 March 2022 (in Polish)',
    },
  },
  {
    image: refFrancuskiMonika,
    date: '2021-07-14',
    from: {
      pl: 'Wieczór Francuski, Gmina Kosakowo',
      en: 'French Evening, Kosakowo Municipality',
    },
    text: {
      pl: 'Dla Moniki Borek „za wsparcie inicjatyw aktywizujących lokalne środowisko senioralne, życzliwość i otwartość na potrzeby innych”.',
      en: 'For Monika Borek, “for supporting initiatives that activate the local senior community, for kindness and openness to the needs of others.”',
    },
    alt: {
      pl: 'Podziękowanie dla Moniki Borek z Wieczoru Francuskiego w Rewskiej Siedzibie Senioralnej',
      en: 'Thank-you certificate for Monika Borek from the French Evening at the senior centre in Rewa (in Polish)',
    },
  },
  {
    image: refFrancuskiSebastian,
    date: '2021-07-14',
    from: {
      pl: 'Wieczór Francuski, Gmina Kosakowo',
      en: 'French Evening, Kosakowo Municipality',
    },
    text: {
      pl: 'Dla Sebastiana Borka „za wsparcie inicjatyw aktywizujących lokalne środowisko senioralne, życzliwość i otwartość na potrzeby innych”.',
      en: 'For Sebastian Borek, “for supporting initiatives that activate the local senior community, for kindness and openness to the needs of others.”',
    },
    alt: {
      pl: 'Podziękowanie dla Sebastiana Borka z Wieczoru Francuskiego w Rewskiej Siedzibie Senioralnej',
      en: 'Thank-you certificate for Sebastian Borek from the French Evening at the senior centre in Rewa (in Polish)',
    },
  },
  {
    image: refKompas,
    date: '2020-10-16',
    from: { pl: 'Nagroda „Kordierytowy Kompas”', en: '“Kordierytowy Kompas” award' },
    text: {
      pl: 'Dla Sebastiana Borka za działalność na rzecz poprawy bezpieczeństwa wodnego na akwenie Zatoki Puckiej.',
      en: 'For Sebastian Borek, for improving water safety on the Bay of Puck.',
    },
    alt: {
      pl: 'Statuetka i dyplom nagrody „Kordierytowy Kompas” dla Sebastiana Borka',
      en: 'Statuette and certificate of the “Kordierytowy Kompas” award for Sebastian Borek',
    },
    extra: {
      image: refKompasDyplom,
      link: { pl: 'Zobacz dyplom', en: 'View certificate' },
      alt: {
        pl: 'Dyplom nagrody „Kordierytowy Kompas” w kategorii Osoba dla Sebastiana Borka, Gdynia, 16.10.2020',
        en: 'Certificate of the “Kordierytowy Kompas” award in the Person category for Sebastian Borek, Gdynia, 16 October 2020 (in Polish)',
      },
    },
  },
  {
    image: refCopernicus,
    date: '2020-06-17',
    from: {
      pl: 'COPERNICUS Podmiot Leczniczy, Gdańsk',
      en: 'COPERNICUS healthcare provider, Gdańsk',
    },
    text: {
      pl: 'Za pomoc w czasie pandemii COVID-19: „Wsparcie z Państwa strony stanowiło dla nas ważny sygnał wsparcia i motywację do kontynuowania naszej pracy”.',
      en: 'For help during the COVID-19 pandemic: “Your support was an important signal of solidarity for us and motivation to continue our work.”',
    },
    alt: {
      pl: 'Podziękowanie spółki COPERNICUS Podmiot Leczniczy dla MBSM za wsparcie w czasie pandemii COVID-19',
      en: 'Thank-you letter from COPERNICUS to MBSM for support during the COVID-19 pandemic (in Polish)',
    },
  },
  {
    image: refLifeguard2020,
    date: '2020',
    from: {
      pl: 'Lifeguard Gdynia',
      en: 'Lifeguard Gdynia',
    },
    text: {
      pl: 'Podziękowanie dla MBSM.',
      en: 'A thank-you to MBSM.',
    },
    alt: {
      pl: 'Pamiątkowa deska surfingowa z podziękowaniem od Lifeguard Gdynia z 2020 roku',
      en: 'Commemorative surfboard with a thank-you from Lifeguard Gdynia, 2020',
    },
  },
  {
    image: refMostyList,
    date: '2019-01-09',
    from: {
      pl: 'Zespół Szkolno-Przedszkolny w Mostach',
      en: 'School and Preschool Complex in Mosty',
    },
    text: {
      pl: '„Zajęcia były przygotowane i poprowadzone z pełnym profesjonalizmem”.',
      en: '“The classes were prepared and delivered with full professionalism.”',
    },
    alt: {
      pl: 'List referencyjny Zespołu Szkolno-Przedszkolnego w Mostach za warsztaty pierwszej pomocy',
      en: 'Reference letter from the School and Preschool Complex in Mosty for first aid workshops (in Polish)',
    },
  },
  {
    image: refMostyWarsztaty,
    date: '2019-01-09',
    from: {
      pl: 'Zespół Szkolno-Przedszkolny w Mostach',
      en: 'School and Preschool Complex in Mosty',
    },
    text: {
      pl: 'Potwierdzenie warsztatów pierwszej pomocy z października 2018 dla 70 uczniów klas VIII. Pismo dla MBSM i OSP Kosakowo.',
      en: 'Confirmation of first aid workshops held in October 2018 for 70 eighth-grade pupils. Letter to MBSM and the Kosakowo volunteer fire brigade.',
    },
    alt: {
      pl: 'Pismo Zespołu Szkolno-Przedszkolnego w Mostach potwierdzające warsztaty pierwszej pomocy dla 70 uczniów',
      en: 'Letter from the School and Preschool Complex in Mosty confirming first aid workshops for 70 pupils (in Polish)',
    },
  },
  {
    image: refPogorze,
    date: '2019-01-08',
    from: {
      pl: 'Szkoła Podstawowa w Pogórzu',
      en: 'Primary School in Pogórze',
    },
    text: {
      pl: '„Szkolenie zostało przygotowane i przeprowadzone w sposób profesjonalny, z należytą starannością”. W warsztatach pierwszej pomocy wzięło udział 201 uczniów.',
      en: '“The training was prepared and delivered professionally and with due care.” 201 pupils took part in the first aid workshops.',
    },
    alt: {
      pl: 'List referencyjny Szkoły Podstawowej w Pogórzu za warsztaty pierwszej pomocy',
      en: 'Reference letter from the Primary School in Pogórze for first aid workshops (in Polish)',
    },
  },
];
