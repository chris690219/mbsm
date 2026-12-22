import type { ImageMetadata } from 'astro';
import refSzkolaKosakowo from './assets/references/2026-11-szkola-podstawowa-kosakowo.jpg';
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
