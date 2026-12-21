import { route, type Lang } from '../i18n/ui';

export const PER_PAGE = 12;

/** Adres strony listy aktualności: 1 = /aktualnosci/, dalej /aktualnosci/strona/N/. */
export function pageHref(lang: Lang, n: number): string {
  const base = route(lang, 'news');
  return n <= 1 ? base : `${base}${lang === 'pl' ? 'strona' : 'page'}/${n}/`;
}
