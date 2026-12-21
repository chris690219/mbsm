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
  osm: 'https://www.openstreetmap.org/search?query=Nadmorska%2036%2C%20Mechelinki',
} as const;

/** Partnerzy na stronie głównej. Logo (plik w src/assets/partners/) do uzupełnienia. */
export const partners = [
  { name: 'Gmina Kosakowo' },
  { name: 'Akademia Marynarki Wojennej' },
  { name: 'PZMiNW' },
  { name: 'Formoza Dive' },
  { name: 'Akwarium Gdyńskie' },
] as { name: string; url?: string }[];

export const coords = '54°36′N / 18°30′E';
