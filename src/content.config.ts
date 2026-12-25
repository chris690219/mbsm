import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['pl', 'en']);

// Wspólne pola: `lang` i `key`. `key` łączy wersję PL i EN tego samego wpisu
// (przełącznik języka), a `url` to końcówka adresu URL (nie `slug`: to pole ma w Astro specjalne znaczenie).
const base = {
  lang,
  key: z.string(),
  url: z.string(),
  title: z.string(),
};

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      ...base,
      date: z.coerce.date(),
      /** Okres pokazywany zamiast dokładnej daty, np. „Sierpień 2021” (kronika projektów: znamy tylko miesiąc). */
      period: z.string().optional(),
      lead: z.string().max(300),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      project: z.string().optional(),
      tags: z.array(z.string()).default([]),
      facebook: z.boolean().default(false),
      /** Adres na starej stronie WordPress (do przekierowań). */
      oldUrl: z.string().optional(),
      /** Album(y) z galerii do pokazania pod wpisem (nazwa pliku albumu bez .md). */
      album: z.union([z.string(), z.array(z.string())]).optional(),
      /** Wydarzenie z kalendarza (jego `key`) – pod wpisem ramka z datą i „Dodaj do kalendarza”. */
      event: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    ...base,
    cover: image().optional(),
    coverAlt: z.string().optional(),
    /** Krótka nazwa na kafelku strony głównej. */
    short: z.string().optional(),
    summary: z.string(),
    status: z.enum(['current', 'archived']),
    period: z.string(),
    /** Rok zakończenia. Projekt `archived` z tym polem trafia do „Zrealizowanych projektów” w danym roku. */
    endYear: z.number().int().optional(),
    audience: z.string(),
    funding: z.string().optional(),
    /** Strona instytucji finansującej: nazwa z `funding` staje się linkiem. */
    fundingUrl: z.url().optional(),
    partners: z.array(z.string()).default([]),
    order: z.number().default(100),
  }),
});

const offer = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/offer' }),
  schema: z.object({
    ...base,
    summary: z.string(),
    group: z.enum(['training', 'water', 'winter']),
    audience: z.string(),
    when: z.string().optional(),
    where: z.string().optional(),
    cost: z.string().optional(),
    /** Zdjęcie z galerii: nazwa albumu + numer zdjęcia (od 0). */
    album: z.string().optional(),
    photo: z.number().int().min(0).default(0),
    order: z.number().default(100),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    ...base,
    /** Początek, z godziną i strefą, np. 2027-01-10T11:00:00+01:00 (dla allDay wystarczy 2027-01-10). */
    start: z.coerce.date(),
    /** Koniec (opcjonalnie). Dla wydarzeń wielodniowych: ostatni dzień. */
    end: z.coerce.date().optional(),
    /** Wydarzenie całodniowe (bez godzin). */
    allDay: z.boolean().default(false),
    /** Powtarzanie, np. co tydzień do końca sezonu. */
    repeat: z.object({ freq: z.enum(['weekly']), until: z.coerce.date() }).optional(),
    /** Kolor w kalendarzu: zielony = seniorzy, niebieski = basen, różowy = Aqua Fit, granatowy = pozostałe. */
    color: z.enum(['green', 'blue', 'pink', 'navy']).default('navy'),
    place: z.string(),
    /** Adres do mapy / kalendarza (opcjonalnie, domyślnie `place`). */
    address: z.string().optional(),
    summary: z.string(),
    /** Link do zapisów lub szczegółów u partnera (opcjonalnie). */
    link: z.string().url().optional(),
    /** Zapisy przez formularz na stronie (docs/zapisy.md). `key` = kod zajęć w arkuszu. */
    signup: z.boolean().default(false),
    /** Dopisek do komunikatu po udanym zapisie, np. co dalej. */
    signupNote: z.string().optional(),
    /** Formularz: `child` = dane uczestnika + style pływania + kontakt do opiekuna; `adult` = uczestnik zapisuje się sam, bez wieku. */
    signupForm: z.enum(['child', 'adult']).default('child'),
    /** Oświadczenia do zaznaczenia (wszystkie wymagane), tylko dla `adult`. */
    signupConfirm: z.array(z.string().max(100)).max(5).default([]),
    /** Dla kogo są zajęcia: zdanie nad formularzem. */
    signupFor: z.string().optional(),
    /** Telefon do zapisów, jeśli inny niż `org.phone`. */
    signupPhone: z.string().optional(),
    tags: z.array(z.string()).default([]),
    project: z.string().optional(),
    album: z.union([z.string(), z.array(z.string())]).optional(),
  }),
});

// Albumy galerii: jeden plik .md na album (wspólny dla PL i EN), zdjęcia w src/assets/gallery/<album>/.
// Powiązanie z wpisami i wydarzeniami: wspólny tag lub projekt + data w odstępie do 3 dni,
// albo wprost polem `album` we wpisie/wydarzeniu. Opis w docs/galeria.md.
const gallery = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/gallery' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    project: z.string().optional(),
    place: z.string().optional(),
    /** Zdjęcia są już w treści wpisu (album z migracji) – pod wpisem tylko link do galerii. */
    inPost: z.string().optional(),
    cover: z.number().int().min(0).default(0),
    photos: z.array(z.object({
      src: image(),
      alt: z.string(),
      altEn: z.string().optional(),
    })).min(1),
  }),
});

export const collections = { posts, projects, offer, events, gallery };
