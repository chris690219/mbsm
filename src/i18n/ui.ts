export const languages = { pl: 'Polski', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pl';

/** Adresy sekcji w obu językach. Klucz = identyfikator sekcji. */
export const routes = {
  home: { pl: '/', en: '/en/' },
  offer: { pl: '/oferta/', en: '/en/offer/' },
  projects: { pl: '/projekty/', en: '/en/projects/' },
  news: { pl: '/aktualnosci/', en: '/en/news/' },
  calendar: { pl: '/kalendarz/', en: '/en/calendar/' },
  gallery: { pl: '/galeria/', en: '/en/gallery/' },
  about: { pl: '/o-nas/', en: '/en/about/' },
  support: { pl: '/wesprzyj/', en: '/en/support/' },
  contact: { pl: '/kontakt/', en: '/en/contact/' },
  privacy: { pl: '/polityka-prywatnosci/', en: '/en/privacy/' },
  accessibility: { pl: '/deklaracja-dostepnosci/', en: '/en/accessibility/' },
} as const;
export type RouteKey = keyof typeof routes;

/** Menu główne (zgodnie z projektem strony głównej). `children` = rozwijane podmenu. */
export const nav: { key: RouteKey; children?: RouteKey[] }[] = [
  { key: 'home' },
  { key: 'about', children: ['about', 'support'] },
  { key: 'projects' },
  { key: 'offer' },
  { key: 'news' },
  { key: 'calendar' },
  { key: 'gallery' },
  { key: 'contact' },
];

export const ui = {
  pl: {
    'site.name': 'Morska Baza Szkoleniowa Mechelinki',
    'site.short': 'MBSM',
    'site.tagline': 'Ratownictwo, nurkowanie, pływanie i morsowanie nad Zatoką Pucką',
    'nav.home': 'Strona główna',
    'nav.offer': 'Szkolenia',
    'nav.projects': 'Nasze projekty',
    'nav.news': 'Aktualności',
    'nav.calendar': 'Kalendarz',
    'nav.gallery': 'Galeria',
    'nav.about': 'O nas',
    'nav.support': 'Wesprzyj',
    'nav.contact': 'Kontakt',
    'nav.privacy': 'Polityka prywatności',
    'nav.accessibility': 'Deklaracja dostępności',
    'about.board': 'Zarząd MBSM',
    'about.docs': 'Dokumenty i referencje',
    'about.docsHint': 'Kliknij folder, aby zobaczyć jego zawartość.',
    'about.reports': 'Sprawozdania i statut',
    'about.refs': 'Referencje i podziękowania',
    'about.report': 'Sprawozdanie za rok',
    'about.statute': 'Statut stowarzyszenia',
    'about.refOpen': 'Zobacz dokument',
    'nav.menu': 'Menu',
    'skip': 'Przejdź do treści',
    'lang.switch': 'English version',
    'cta.contact': 'Skontaktuj się',
    'cta.projects': 'Zobacz projekty',
    'cta.support': 'Przekaż 1,5%',
    'readMore': 'Czytaj dalej',
    'allNews': 'Wszystkie aktualności',
    'latestNews': 'Najnowsze aktualności',
    'upcoming': 'Najbliższe wydarzenia',
    'past': 'Minione wydarzenia',
    'noUpcoming': 'Brak zaplanowanych wydarzeń. Śledź nasz Facebook.',
    'empty': 'Wkrótce.',
    'project.current': 'Bieżące projekty',
    'project.archived': 'Archiwum projektów',
    'project.done': 'Zrealizowane projekty',
    'project.years': 'Przejdź do roku',
    'project.period': 'Okres',
    'project.audience': 'Dla kogo',
    'project.funding': 'Finansowanie',
    'project.partners': 'Partnerzy',
    'project.posts': 'Wpisy o projekcie',
    'offer.training': 'Szkolenia',
    'offer.water': 'Zajęcia wodne',
    'offer.winter': 'Morsowanie',
    'offer.audience': 'Dla kogo',
    'offer.when': 'Kiedy',
    'offer.where': 'Gdzie',
    'offer.cost': 'Koszt',
    'offer.ask': 'Zapytaj o termin',
    'footer.address': 'Baza',
    'footer.mail': 'Adres do korespondencji',
    'back': 'Wróć',
    'hero.motto': 'Szkolimy • Edukujemy • Ratujemy',
    'hero.slogan': 'Bezpieczeństwo. Pasja. Morze.',
    'hero.cta': 'Poznaj nas',
    'hero.support': 'Wesprzyj nas',
    'pillar.safety': 'Szkolenia i bezpieczeństwo wodne',
    'pillar.edu': 'Edukacja morska',
    'pillar.sport': 'Sport wodny i rekreacja',
    'pillar.social': 'Integracja i działalność społeczna',
    'home.projects': 'Nasze projekty',
    'home.allProjects': 'Zobacz wszystkie projekty',
    'home.news': 'Aktualności i wydarzenia',
    'home.allNews': 'Zobacz wszystkie',
    'home.partners': 'Partnerzy i współpraca',
    'a11y.newTab': 'otwiera się w nowej karcie',
    'home.partnersSlogan': 'Razem tworzymy bezpieczną i aktywną społeczność',
    'home.coopTitle': 'Współpraca i wsparcie',
    'home.coopText': 'Razem możemy więcej – dołącz do naszej misji!',
    'footer.rights': 'Stowarzyszenie Morska Baza Szkoleniowa Mechelinki',
    'gallery.intro': 'Zdjęcia z naszych zajęć, szkoleń i wydarzeń. Wybierz temat, aby zawęzić listę.',
    'gallery.all': 'Wszystkie',
    'gallery.filter': 'Filtruj albumy',
    'gallery.photos': 'zdjęć',
    'gallery.back': 'Wszystkie albumy',
    'gallery.related': 'Zdjęcia z galerii',
    'gallery.seeAlbum': 'Zobacz album w galerii',
    'gallery.posts': 'Wpisy z tego wydarzenia',
    'gallery.project': 'Albumy z projektu',
    'gallery.open': 'Powiększ zdjęcie',
    'gallery.close': 'Zamknij',
    'gallery.prev': 'Poprzednie zdjęcie',
    'gallery.next': 'Następne zdjęcie',
    'gallery.empty': 'Galeria w przygotowaniu.',
    'gallery.photo': 'Zdjęcie',
    'gallery.of': 'z',
    'cal.add': 'Dodaj do kalendarza',
    'cal.google': 'Kalendarz Google',
    'cal.ics': 'Apple / Outlook / inny (.ics)',
    'cal.subscribe': 'Subskrybuj cały kalendarz MBSM',
    'cal.prev': 'Poprzedni miesiąc',
    'cal.next': 'Następny miesiąc',
    'cal.today': 'Dziś',
    'cal.month': 'Miesiąc',
    'cal.list': 'Lista',
    'cal.view': 'Widok kalendarza',
    'cal.inMonth': 'Wydarzenia w tym miesiącu',
    'cal.none': 'Brak wydarzeń w tym miesiącu.',
    'cal.more': 'więcej',
    'cal.allDay': 'cały dzień',
    'cal.when': 'Kiedy',
    'cal.where': 'Gdzie',
    'cal.weekly': 'co tydzień do',
    'cal.details': 'Szczegóły i zapisy',
    'cal.back': 'Wróć do kalendarza',
    'cal.event': 'Wydarzenie',
    'cal.posts': 'Wpisy o tym wydarzeniu',
    'cal.map': 'Pokaż na mapie',
  },
  en: {
    'site.name': 'Mechelinki Maritime Training Base',
    'site.short': 'MBSM',
    'site.tagline': 'Water rescue, diving, swimming and winter swimming on the Bay of Puck',
    'nav.home': 'Home',
    'nav.offer': 'Training',
    'nav.projects': 'Our projects',
    'nav.news': 'News',
    'nav.calendar': 'Calendar',
    'nav.gallery': 'Gallery',
    'nav.about': 'About us',
    'nav.support': 'Support us',
    'nav.contact': 'Contact',
    'nav.privacy': 'Privacy policy',
    'nav.accessibility': 'Accessibility statement',
    'about.board': 'MBSM Board',
    'about.docs': 'Documents and references',
    'about.docsHint': 'Click a folder to see what is inside.',
    'about.reports': 'Reports and statute',
    'about.refs': 'References and acknowledgements',
    'about.report': 'Annual report',
    'about.statute': 'Statute of the association',
    'about.refOpen': 'View document',
    'nav.menu': 'Menu',
    'skip': 'Skip to content',
    'lang.switch': 'Wersja polska',
    'cta.contact': 'Get in touch',
    'cta.projects': 'See our projects',
    'cta.support': 'Support us',
    'readMore': 'Read more',
    'allNews': 'All news',
    'latestNews': 'Latest news',
    'upcoming': 'Upcoming events',
    'past': 'Past events',
    'noUpcoming': 'No events scheduled yet. Follow us on Facebook.',
    'empty': 'Coming soon.',
    'project.current': 'Current projects',
    'project.archived': 'Project archive',
    'project.done': 'Completed projects',
    'project.years': 'Jump to year',
    'project.period': 'Period',
    'project.audience': 'Who it is for',
    'project.funding': 'Funding',
    'project.partners': 'Partners',
    'project.posts': 'Related news',
    'offer.training': 'Training',
    'offer.water': 'Water activities',
    'offer.winter': 'Winter swimming',
    'offer.audience': 'Who it is for',
    'offer.when': 'When',
    'offer.where': 'Where',
    'offer.cost': 'Cost',
    'offer.ask': 'Ask about dates',
    'footer.address': 'Base',
    'footer.mail': 'Postal address',
    'back': 'Back',
    'hero.motto': 'We train • We educate • We rescue',
    'hero.slogan': 'Safety. Passion. Sea.',
    'hero.cta': 'About us',
    'hero.support': 'Support us',
    'pillar.safety': 'Training and water safety',
    'pillar.edu': 'Maritime education',
    'pillar.sport': 'Water sports and recreation',
    'pillar.social': 'Inclusion and community work',
    'home.projects': 'Our projects',
    'home.allProjects': 'See all projects',
    'home.news': 'News and events',
    'home.allNews': 'See all',
    'home.partners': 'Partners',
    'a11y.newTab': 'opens in a new tab',
    'home.partnersSlogan': 'Together we build a safe and active community',
    'home.coopTitle': 'Cooperation and support',
    'home.coopText': 'Together we can do more – join our mission!',
    'footer.rights': 'Mechelinki Maritime Training Base Association',
    'gallery.intro': 'Photos from our classes, training and events. Pick a topic to narrow the list.',
    'gallery.all': 'All',
    'gallery.filter': 'Filter albums',
    'gallery.photos': 'photos',
    'gallery.back': 'All albums',
    'gallery.related': 'Photos from the gallery',
    'gallery.seeAlbum': 'See the album in the gallery',
    'gallery.posts': 'Posts about this event',
    'gallery.project': 'Project albums',
    'gallery.open': 'Enlarge photo',
    'gallery.close': 'Close',
    'gallery.prev': 'Previous photo',
    'gallery.next': 'Next photo',
    'gallery.empty': 'Gallery coming soon.',
    'gallery.photo': 'Photo',
    'gallery.of': 'of',
    'cal.add': 'Add to calendar',
    'cal.google': 'Google Calendar',
    'cal.ics': 'Apple / Outlook / other (.ics)',
    'cal.subscribe': 'Subscribe to the whole MBSM calendar',
    'cal.prev': 'Previous month',
    'cal.next': 'Next month',
    'cal.today': 'Today',
    'cal.month': 'Month',
    'cal.list': 'List',
    'cal.view': 'Calendar view',
    'cal.inMonth': 'Events this month',
    'cal.none': 'No events this month.',
    'cal.more': 'more',
    'cal.allDay': 'all day',
    'cal.when': 'When',
    'cal.where': 'Where',
    'cal.weekly': 'weekly until',
    'cal.details': 'Details and registration',
    'cal.back': 'Back to the calendar',
    'cal.event': 'Event',
    'cal.posts': 'Posts about this event',
    'cal.map': 'Show on map',
  },
} as const;

export type UiKey = keyof (typeof ui)['pl'];

/** Nazwy tagów galerii po angielsku (tagi zapisujemy po polsku). Brak = bez tłumaczenia. */
export const tagEn: Record<string, string> = {
  'Morsowanie': 'Winter swimming', 'Ratownictwo': 'Water rescue', 'Szkolenia': 'Training',
  'Nurkowanie': 'Diving', 'Integracja': 'Inclusion', 'Seniorzy': 'Seniors', 'Pierwsza pomoc': 'First aid',
  'Baza': 'The base', 'Sporty wodne': 'Water sports', 'Dzieci': 'Children', 'Konferencje': 'Conferences',
};
/** „3 zdjęcia”, „5 zdjęć”, „1 photo”. */
export function photosLabel(n: number, lang: Lang): string {
  if (lang === 'en') return `${n} ${n === 1 ? 'photo' : 'photos'}`;
  const d = n % 10, dd = n % 100;
  const w = n === 1 ? 'zdjęcie' : d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? 'zdjęcia' : 'zdjęć';
  return `${n} ${w}`;
}
/** „1 dokument / 2 dokumenty / 5 dokumentów”. */
export function docsLabel(n: number, lang: Lang): string {
  if (lang === 'en') return `${n} ${n === 1 ? 'document' : 'documents'}`;
  const few = n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14);
  return `${n} ${n === 1 ? 'dokument' : few ? 'dokumenty' : 'dokumentów'}`;
}

export const tagLabel = (tag: string, lang: Lang) => (lang === 'en' && tagEn[tag]) || tag;

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui.pl[key];
}

/** Prefiks adresu, gdy strona nie stoi w katalogu głównym domeny (np. testowo na GitHub Pages). */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Adres sekcji z uwzględnieniem prefiksu. Linki wewnętrzne buduj zawsze przez tę funkcję. */
export function route(lang: Lang, key: RouteKey): string {
  return BASE + routes[key][lang];
}

/** Dowolna ścieżka wewnętrzna z prefiksem, np. asset('/favicon.svg'). */
export function asset(path: string): string {
  return BASE + path;
}

export function formatTime(date: Date, lang: Lang): string {
  return date.toLocaleTimeString(lang === 'pl' ? 'pl-PL' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
}

/** Data z dokumentu: „RRRR-MM-DD”, „RRRR-MM” (miesiąc i rok) albo „RRRR” (sam rok). */
export function formatPartialDate(date: string, lang: Lang): string {
  if (date.length === 4) return date;
  if (date.length === 10) return formatDate(new Date(date), lang);
  return new Date(`${date}-01T12:00:00Z`).toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'Europe/Warsaw' });
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Warsaw',
  });
}
