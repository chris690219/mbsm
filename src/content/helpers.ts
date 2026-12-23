import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export async function postsFor(lang: Lang) {
  const all = await getCollection('posts', (p) => p.data.lang === lang && (import.meta.env.DEV || !p.data.draft));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Tag wpisów, które tworzą listę „Zrealizowane projekty” na stronie Nasze projekty. */
export const HISTORY_TAG = 'Kronika';

/** Zrealizowane projekty pogrupowane po roku, od najnowszych: wpisy z kroniki i zakończone projekty (`endYear`). */
export async function projectHistory(lang: Lang) {
  const years = new Map<number, CollectionEntry<'posts'>[]>();
  // Przy tej samej dacie kolejność według `key`, żeby była identyczna w PL i EN.
  const items = (await postsFor(lang))
    .filter((p) => p.data.tags.includes(HISTORY_TAG))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.key.localeCompare(b.data.key));
  for (const p of items) {
    const y = p.data.date.getUTCFullYear();
    years.set(y, [...(years.get(y) ?? []), p]);
  }
  const done = (await projectsFor(lang)).filter((p) => p.data.status === 'archived' && p.data.endYear);
  for (const p of done) if (!years.has(p.data.endYear!)) years.set(p.data.endYear!, []);
  return [...years]
    .sort(([a], [b]) => b - a)
    .map(([year, items]) => ({ year, items, projects: done.filter((p) => p.data.endYear === year) }));
}

export async function projectsFor(lang: Lang) {
  const all = await getCollection('projects', (p) => p.data.lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function offerFor(lang: Lang) {
  const all = await getCollection('offer', (p) => p.data.lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function eventsFor(lang: Lang) {
  const all = await getCollection('events', (p) => p.data.lang === lang);
  const now = Date.now();
  const end = (e: CollectionEntry<'events'>) => (e.data.end ?? e.data.start).valueOf();
  return {
    upcoming: all.filter((e) => end(e) >= now).sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf()),
    past: all.filter((e) => end(e) < now).sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf()),
  };
}

type Translatable = 'posts' | 'projects' | 'offer' | 'events';

/** Odpowiednik wpisu w drugim języku (po polu `key`). */
export async function translationOf<C extends Translatable>(collection: C, key: string, lang: Lang) {
  const all = await getCollection(collection);
  return all.find((e) => e.data.key === key && e.data.lang === lang) as CollectionEntry<C> | undefined;
}

// ---------- Galeria ----------

/** Tagi zbyt ogólne, żeby łączyć po nich albumy z wpisami. */
const GENERIC_TAGS = new Set(['aktualności', 'kronika', 'ogłoszenia', 'news', 'wydarzenia', 'projekty']);
const norm = (t: string) => t.trim().toLowerCase();
const DAY = 86_400_000;
/** Ile dni przed/po dacie wpisu (wydarzenia) szukać albumów. */
export const ALBUM_WINDOW_DAYS = 3;

export async function albums() {
  const all = await getCollection('gallery');
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export type Album = CollectionEntry<'gallery'>;

export const albumTitle = (a: Album, lang: Lang) => (lang === 'en' && a.data.titleEn) || a.data.title;
export const photoAlt = (p: Album['data']['photos'][number], lang: Lang) => (lang === 'en' && p.altEn) || p.alt;

const asList = (v?: string | string[]) => (v == null ? [] : Array.isArray(v) ? v : [v]);

function matches(a: Album, tags: string[], project: string | undefined, from: Date, to: Date) {
  const start = from.valueOf() - ALBUM_WINDOW_DAYS * DAY;
  const end = to.valueOf() + ALBUM_WINDOW_DAYS * DAY;
  const d = a.data.date.valueOf();
  if (d < start || d > end) return false;
  const mine = new Set(tags.map(norm).filter((t) => !GENERIC_TAGS.has(t)));
  if (a.data.tags.some((t) => mine.has(norm(t)))) return true;
  return !!project && a.data.project === project;
}

/** Albumy do pokazania pod wpisem: wskazane polem `album` + dopasowane po tagu/projekcie i dacie. */
export async function albumsForPost(post: CollectionEntry<'posts'>) {
  const all = await albums();
  const explicit = asList(post.data.album);
  return all.filter((a) =>
    explicit.includes(a.id) || a.data.inPost === post.data.key ||
    matches(a, post.data.tags, post.data.project, post.data.date, post.data.date));
}

export async function albumsForEvent(e: CollectionEntry<'events'>) {
  const all = await albums();
  const explicit = asList(e.data.album);
  return all.filter((a) => explicit.includes(a.id) || matches(a, e.data.tags, e.data.project, e.data.start, e.data.end ?? e.data.start));
}

export async function albumsForProject(key: string) {
  return (await albums()).filter((a) => a.data.project === key);
}

/** Wpisy powiązane z albumem (odwrotność albumsForPost). */
export async function postsForAlbum(a: Album, lang: Lang) {
  const posts = await postsFor(lang);
  const out = [];
  for (const p of posts) if ((await albumsForPost(p)).some((x) => x.id === a.id)) out.push(p);
  return out;
}

/** Zdjęcie z galerii przypisane do pozycji oferty (pola `album` + `photo`). */
export async function offerPhoto(o: CollectionEntry<'offer'>) {
  if (!o.data.album) return undefined;
  const a = (await albums()).find((x) => x.id === o.data.album);
  if (!a) throw new Error(`Oferta „${o.id}”: brak albumu „${o.data.album}” w src/content/gallery/`);
  return { album: a, photo: a.data.photos[o.data.photo] ?? a.data.photos[0] };
}
