import type { APIRoute } from 'astro';
import { getAllEvents } from '../utils/events';
import { buildIcsCalendar } from '../utils/ics';

export const GET: APIRoute = async (context) => {
  const events = await getAllEvents();
  const body = buildIcsCalendar(events.map((e) => e.data), context.site);
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="lhc-eventos.ics"',
    },
  });
};
