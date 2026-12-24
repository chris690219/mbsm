// Kalendarz: wystąpienia wydarzeń (z powtarzaniem), linki „Dodaj do kalendarza” i pliki .ics.
import { getCollection, type CollectionEntry } from 'astro:content';
import { route, type Lang } from '../i18n/ui';
import { org } from '../site';

export type Ev = CollectionEntry<'events'>;
const TZ = 'Europe/Warsaw';
const DAY = 86_400_000;

/** Data w strefie Warszawy jako RRRR-MM-DD. */
export const localDay = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

export const eventHref = (e: Ev) => `${route(e.data.lang as Lang, 'calendar')}${e.data.url}/`;
export const icsHref = (e: Ev) => `${route(e.data.lang as Lang, 'calendar')}${e.data.url}.ics`;

/** Adres formularza zapisów. Brak, gdy wydarzenie nie ma zapisów albo nie podłączono arkusza (`org.signupUrl`). */
export const signupHref = (e: Ev) =>
  e.data.signup && org.signupUrl ? `${eventHref(e)}${e.data.lang === 'pl' ? 'zapisy' : 'signup'}/` : undefined;
export const signupEvents = async (lang: Lang) =>
  (await getCollection('events')).filter((e) => e.data.lang === lang && signupHref(e));

/** Wydarzenia dla języka; w EN brakujące tłumaczenia uzupełnia wersja PL. */
export async function calendarEvents(lang: Lang) {
  const all = await getCollection('events');
  const mine = all.filter((e) => e.data.lang === lang);
  if (lang === 'pl') return mine;
  const keys = new Set(mine.map((e) => e.data.key));
  return [...mine, ...all.filter((e) => e.data.lang === 'pl' && !keys.has(e.data.key))];
}

/** Wydarzenie wpisu: pole `event:` albo wydarzenie o tym samym `key`. */
export function eventForPost(post: CollectionEntry<'posts'>, events: Ev[]) {
  const key = post.data.event ?? post.data.key;
  const e = events.find((x) => x.data.key === key);
  if (post.data.event && !e) throw new Error(`Wpis „${post.id}”: brak wydarzenia o key „${post.data.event}”`);
  return e;
}

/** Data i godzina zegarowa w Polsce, zapisane jako UTC (do liczenia tygodni niezależnie od zmiany czasu). */
function wall(d: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(d).map((x) => [x.type, Number(x.value)]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
}
/** Ta sama godzina na zegarze `i` tygodni później (także po zmianie czasu letni/zimowy). */
function addWeeks(d: Date, i: number) {
  const moved = new Date(d.valueOf() + i * 7 * DAY);
  return new Date(moved.valueOf() + wall(d) + i * 7 * DAY - wall(moved));
}

/** Kolejne wystąpienia (dla `repeat`), maks. 60. */
export function occurrences(e: Ev): { start: Date; end: Date }[] {
  const start = e.data.start;
  const end = e.data.end ?? e.data.start;
  if (!e.data.repeat) return [{ start, end }];
  const out = [];
  for (let i = 0; i < 60; i++) {
    const s = addWeeks(start, i);
    if (localDay(s) > localDay(e.data.repeat.until)) break; // `until` = cały ostatni dzień
    out.push({ start: s, end: addWeeks(end, i) });
  }
  return out;
}

const pad = (n: number) => String(n).padStart(2, '0');
const utc = (d: Date) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
/** Czas lokalny (Polska) bez strefy – przy powtarzaniu godzina nie przesuwa się po zmianie czasu. */
const local = (d: Date) => utc(new Date(wall(d))).slice(0, -1);
const ymd = (d: Date) => localDay(d).replaceAll('-', '');
const nextDay = (d: Date) => ymd(new Date(d.valueOf() + DAY));

// UNTIL obejmuje cały ostatni dzień (koniec doby UTC daty `until` – po każdej godzinie zajęć w Polsce).
const rrule = (e: Ev) => `FREQ=WEEKLY;UNTIL=${e.data.allDay ? ymd(e.data.repeat!.until) : `${ymd(e.data.repeat!.until)}T235959Z`}`;

/** Link „Dodaj do Google Calendar”. */
export function googleUrl(e: Ev, site: URL) {
  const end = e.data.end ?? (e.data.allDay ? e.data.start : new Date(e.data.start.valueOf() + 2 * 3600_000));
  const dates = e.data.allDay ? `${ymd(e.data.start)}/${nextDay(end)}` : `${local(e.data.start)}/${local(end)}`; // strefa w parametrze ctz
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.data.title,
    dates,
    details: `${e.data.summary}\n\n${new URL(eventHref(e), site).href}`,
    location: e.data.address ?? e.data.place,
    ctz: TZ,
  });
  if (e.data.repeat) q.set('recur', `RRULE:${rrule(e)}`);
  return `https://calendar.google.com/calendar/render?${q}`;
}

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (m) => `\\${m}`);
/** Linie dłuższe niż 75 bajtów zawijamy wg RFC 5545. */
function fold(line: string) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const parts: string[] = [];
  let cur = '';
  for (const ch of line) {
    if (new TextEncoder().encode(cur + ch).length > (parts.length ? 74 : 75)) { parts.push(cur); cur = ''; }
    cur += ch;
  }
  parts.push(cur);
  return parts.join('\r\n ');
}

export function vevent(e: Ev, site: URL) {
  const end = e.data.end ?? (e.data.allDay ? e.data.start : new Date(e.data.start.valueOf() + 2 * 3600_000));
  const url = new URL(eventHref(e), site).href;
  const lines = [
    'BEGIN:VEVENT',
    `UID:${e.data.key}-${e.data.lang}@mbsm.org.pl`,
    `DTSTAMP:${utc(new Date())}`,
    ...(e.data.allDay
      ? [`DTSTART;VALUE=DATE:${ymd(e.data.start)}`, `DTEND;VALUE=DATE:${nextDay(end)}`]
      : [`DTSTART;TZID=${TZ}:${local(e.data.start)}`, `DTEND;TZID=${TZ}:${local(end)}`]),
    ...(e.data.repeat ? [`RRULE:${rrule(e)}`] : []),
    `SUMMARY:${esc(e.data.title)}`,
    `DESCRIPTION:${esc(`${e.data.summary}\n\n${url}`)}`,
    `LOCATION:${esc(e.data.address ?? e.data.place)}`,
    `URL:${url}`,
    'END:VEVENT',
  ];
  return lines.map(fold).join('\r\n');
}

const VTIMEZONE = [
  'BEGIN:VTIMEZONE', `TZID:${TZ}`,
  'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
  'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
  'END:VTIMEZONE',
];

export function ics(events: Ev[], site: URL, name = 'MBSM – Morska Baza Szkoleniowa Mechelinki') {
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MBSM//Kalendarz//PL', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    fold(`X-WR-CALNAME:${esc(name)}`), `X-WR-TIMEZONE:${TZ}`, ...VTIMEZONE,
    ...events.map((e) => vevent(e, site)),
    'END:VCALENDAR', '',
  ].join('\r\n');
}
