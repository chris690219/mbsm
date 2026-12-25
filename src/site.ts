/** Dane organizacji. Jedno miejsce do zmiany adresu, telefonu itd. */
export const org = {
  name: 'Stowarzyszenie Morska Baza Szkoleniowa Mechelinki',
  base: { street: 'ul. Nadmorska 36, Hangar, Boks 1', city: '81-198 Mechelinki' },
  mail: { street: 'ul. Stanisława Lema 20A', city: '81-198 Suchy Dwór' },
  phone: '+48 509 412 001',
  email: 's.borek@mbsm.org.pl',
  krs: '0000721677',
  nip: '5871715213',
  bank: { name: 'mBank', account: '74 1140 2004 0000 3502 7916 6823' },
  facebook: 'https://www.facebook.com/MorskaBazaMechelinki',
  instagram: 'https://www.instagram.com/mbsmechelinki/',
  /** Link do wpłat online (np. Stripe Payment Link / Tpay / Przelewy24): BLIK, Apple Pay, karta.
   *  Pusty = na stronie „Wesprzyj” jest tylko przelew. */
  donateUrl: '' as string,
  /** Adres wdrożenia Apps Script z arkusza zapisów (docs/zapisy.md), https://script.google.com/macros/s/…/exec.
   *  Pusty = przycisk „Zapisz się” i formularz się nie pokazują. */
  signupUrl: (import.meta.env.PUBLIC_SIGNUP_URL ?? 'https://script.google.com/macros/s/AKfycbyPE9p4d5QW7FMvFDbt7u9Ib1OfnDFbMucrtf-qsMe1ISbUfZyISRbC15rQtIc7LE5r1A/exec') as string,
  osm: 'https://www.openstreetmap.org/search?query=Nadmorska%2036%2C%20Mechelinki',
} as const;

import type { ImageMetadata } from 'astro';
import fotoPrezes from './assets/about/sebastian-borek.jpg';
import fotoWiceprezes from './assets/about/monika-borek.jpg';
import logoKosakowo from './assets/partners/gmina-kosakowo.png';
import logoJit from './assets/partners/jit-team.png';
import logoGsp from './assets/partners/gas-storage-poland.png';
import logoTicada from './assets/partners/ticada.png';
import logoOspRw from './assets/partners/osp-rw-gdynia.png';
import logoFormozaDive from './assets/partners/formoza-dive.png';
import logoKrsFormoza from './assets/partners/krs-formoza.png';

/** Zarząd (strona „O nas”). */
export const board = [
  { name: 'Sebastian Borek', role: { pl: 'prezes zarządu', en: 'President of the Board' }, photo: fotoPrezes, email: 's.borek@mbsm.org.pl', facebook: 'https://www.facebook.com/sebastian.borek.12' },
  { name: 'Monika Borek', role: { pl: 'wiceprezes zarządu', en: 'Vice President of the Board' }, photo: fotoWiceprezes, email: 'biuro@mbsm.org.pl', facebook: 'https://www.facebook.com/monika.borek.5811' },
];

/** Partnerzy na stronie głównej (logo w src/assets/partners/). Pierwsze 4 w górnej linii, kolejne 3 wyśrodkowane pod nimi. Bez `url` logo nie jest linkiem. */
export const partners: { name: string; url?: string; logo: ImageMetadata }[] = [
  { name: 'Gmina Kosakowo', url: 'https://gminakosakowo.pl', logo: logoKosakowo },
  { name: 'Gas Storage Poland', url: 'https://ipi.gasstoragepoland.pl', logo: logoGsp },
  { name: 'Jit Team', url: 'https://jit.team', logo: logoJit },
  { name: 'Ticada', url: 'https://ticada.pl', logo: logoTicada },
  { name: 'OSP Ratownictwo Wodne Gdynia', url: 'https://ospgdynia.pl', logo: logoOspRw },
  { name: 'Formoza Dive', logo: logoFormozaDive },
  { name: 'KRS Formoza', url: 'https://www.facebook.com/krsformoza', logo: logoKrsFormoza },
];

export const coords = '54°36′N / 18°30′E';
