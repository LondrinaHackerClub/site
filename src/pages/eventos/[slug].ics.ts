import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { buildIcsCalendar } from '../../utils/ics';

export const getStaticPaths: GetStaticPaths = async () => {
  const events = await getCollection('eventos');
  return events.map((event) => ({
    params: { slug: event.data.slug },
    props: { event: event.data },
  }));
};

export const GET: APIRoute = async ({ props, site }) => {
  const ev = props.event;
  const body = buildIcsCalendar([ev], site);
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${ev.slug}.ics"`,
    },
  });
};
