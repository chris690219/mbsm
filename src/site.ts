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
  /** Link do wpłat online (np. Stripe Payment Link / Tpay / Przelewy24): BLIK, Apple Pay, karta.
   *  Pusty = na stronie „Wesprzyj” jest tylko przelew. */
  donateUrl: '' as string,
  osm: 'https://www.openstreetmap.org/search?query=Nadmorska%2036%2C%20Mechelinki',
} as const;

import type { ImageMetadata } from 'astro';
import logoKosakowo from './assets/partners/gmina-kosakowo.png';
import logoJit from './assets/partners/jit-team.png';
import logoGsp from './assets/partners/gas-storage-poland.png';
import logoTicada from './assets/partners/ticada.png';

/** Partnerzy na stronie głównej (logo w src/assets/partners/). */
export const partners: { name: string; url: string; logo: ImageMetadata }[] = [
  { name: 'Gmina Kosakowo', url: 'https://gminakosakowo.pl', logo: logoKosakowo },
  { name: 'Jit Team', url: 'https://jit.team', logo: logoJit },
  { name: 'Gas Storage Poland', url: 'https://ipi.gasstoragepoland.pl', logo: logoGsp },
  { name: 'Ticada', url: 'https://ticada.pl', logo: logoTicada },
];

export const coords = '54°36′N / 18°30′E';
