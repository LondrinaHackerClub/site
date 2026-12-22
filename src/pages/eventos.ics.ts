import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildIcsCalendar } from '../utils/ics';

export const GET: APIRoute = async () => {
  const events = (await getCollection('eventos')).sort(
    (a, b) => new Date(a.data.start_at).getTime() - new Date(b.data.start_at).getTime()
  );
  const body = buildIcsCalendar(events.map((e) => e.data));
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="lhc-eventos.ics"',
    },
  });
};
