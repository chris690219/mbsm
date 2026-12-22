import type { APIRoute } from 'astro';
import { calendarEvents, ics } from '../../../content/calendar';
export const GET: APIRoute = async ({ site }) =>
  new Response(ics(await calendarEvents('en'), site ?? new URL('https://mbsm.org.pl')), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
