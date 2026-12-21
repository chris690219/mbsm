import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export async function postsFor(lang: Lang) {
  const all = await getCollection('posts', (p) => p.data.lang === lang && (import.meta.env.DEV || !p.data.draft));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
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
