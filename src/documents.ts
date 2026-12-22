import type { ImageMetadata } from 'astro';
import refSzkolaKosakowo from './assets/references/2026-11-szkola-podstawowa-kosakowo.jpg';
import refGops from './assets/references/2026-12-gops-kosakowo.jpg';
import refSad from './assets/references/2026-12-sad-rejonowy-gdansk-polnoc.jpg';
import refKlub from './assets/references/2026-08-klub-samopomocy-kosakowo.jpg';
import refKompas from './assets/references/2020-10-kordierytowy-kompas.jpg';

/** Foldery na dole strony „O nas”. Jak dodać dokument: docs/dokumenty-i-referencje.md */

/** Lata sprawozdań. Plik: public/dokumenty/sprawozdanie-<rok>.pdf */
export const reportYears = [2025, 2024, 2023, 2022, 2021, 2020];

type Text = { pl: string; en: string };
export interface Reference {
  image: ImageMetadata;
  date: string; // RRRR-MM-DD
  from: Text;   // kto wystawił / nazwa wyróżnienia
  text: Text;   // cytat albo jedno zdanie opisu
  alt: Text;
}

/** Referencje, podziękowania i wyróżnienia, od najnowszych. */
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
  },
];
