import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ics } from '../../../content/calendar';
export async function getStaticPaths() {
  return (await getCollection('events', (e) => e.data.lang === 'en')).map((event) => ({ params: { url: event.data.url }, props: { event } }));
}
export const GET: APIRoute = ({ props, site }) =>
  new Response(ics([props.event], site ?? new URL('https://mbsm.org.pl')), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
