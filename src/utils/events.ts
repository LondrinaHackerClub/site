import { getCollection, type CollectionEntry } from 'astro:content';

export type EventEntry = CollectionEntry<'eventos'>;
export type EventData = EventEntry['data'];
export type EventStatus = EventData['status'];
export type EventDisplayStatus = EventStatus | 'ENDED';

export const EVENT_STATUS_META: Record<EventDisplayStatus, { label: string; cls: string }> = {
  CONFIRMED: { label: 'Confirmado', cls: 'badge badge-ok' },
  TENTATIVE: { label: 'A confirmar', cls: 'badge badge-warn' },
  CANCELLED: { label: 'Cancelado', cls: 'badge badge-cancel' },
  ENDED: { label: 'Encerrado', cls: 'badge' },
};

export const MODALITY_LABEL: Record<EventData['modality'], string> = {
  presencial: 'Presencial',
  online: 'Online',
  hibrido: 'Híbrido',
};

const PLACEHOLDER_LOCATION_RE = /\b(a confirmar|a definir|tbd|registro hist[oó]rico)\b/i;

export function normalizeBasePath(base: string = import.meta.env.BASE_URL || '/'): string {
  const trimmed = base.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

export function buildCanonicalUrl(relativePath: string, site?: URL | string): string {
  const origin = new URL(site ?? 'https://lhc.seg.br').origin;
  const base = normalizeBasePath();
  const clean = relativePath.replace(/^\/+/, '');
  return new URL(`${base}${clean}`, origin).href;
}

export function getEventDisplayStatus(
  ev: Pick<EventData, 'status' | 'end_at'>,
  nowMs: number = Date.now(),
): EventDisplayStatus {
  if (ev.status === 'CANCELLED') return 'CANCELLED';
  if (Date.parse(ev.end_at) < nowMs) return 'ENDED';
  return ev.status;
}

export function compareEventsNewestFirst(a: EventEntry, b: EventEntry): number {
  const startDiff = Date.parse(b.data.start_at) - Date.parse(a.data.start_at);
  if (startDiff !== 0) return startDiff;

  const endDiff = Date.parse(b.data.end_at) - Date.parse(a.data.end_at);
  if (endDiff !== 0) return endDiff;

  const updA = Date.parse(a.data.updated_at ?? a.data.start_at);
  const updB = Date.parse(b.data.updated_at ?? b.data.start_at);
  const updDiff = updB - updA;
  if (updDiff !== 0) return updDiff;

  return a.data.slug.localeCompare(b.data.slug);
}

export function isTemplateSlug(slug: string): boolean {
  return slug.startsWith('_') || /(?:^|-)template(?:-|$)/i.test(slug);
}

export async function getAllEvents(): Promise<EventEntry[]> {
  const events = await getCollection('eventos', ({ data }) => !isTemplateSlug(data.slug));
  return events.sort(compareEventsNewestFirst);
}

function formatCompactUtc(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

function formatIsoUtcNoMs(iso: string): string {
  return new Date(iso).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function getOnlineLabel(urlStr: string): string {
  try {
    const host = new URL(urlStr).hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'meet.google.com') return 'Google Meet';
    if (host === 'meet.jit.si') return 'Jitsi Meet';
    if (host === 'conferenciaweb.rnp.br') return 'ConferênciaWeb RNP';
    if (host === 'youtube.com' || host === 'youtu.be') return 'YouTube';
    if (host === 'twitch.tv') return 'Twitch';
    if (host === 'teams.microsoft.com') return 'Microsoft Teams';
    if (host.endsWith('zoom.us')) return 'Zoom';
    return host;
  } catch {
    return 'Link da sessão online';
  }
}

export function buildEventDescription(
  ev: EventData,
  opts: {
    eventUrl: string;
    mapsUrl?: string;
    onlineUrl?: string;
    maxLength?: number;
  },
): string {
  const lines: string[] = [
    ev.description.trim(),
    '',
    `Modalidade: ${MODALITY_LABEL[ev.modality]}`,
    `Local: ${ev.location}`,
  ];
  if (ev.audience) lines.push(`Público: ${ev.audience}`);
  if (opts.mapsUrl) lines.push(`Mapa: ${opts.mapsUrl}`);
  if (opts.onlineUrl) lines.push(`Sala online: ${opts.onlineUrl}`);
  if (ev.rsvp_url) lines.push(`Inscrição / informações: ${ev.rsvp_url}`);
  lines.push(`Página do evento: ${opts.eventUrl}`);

  const full = lines.join('\n');
  if (!opts.maxLength || full.length <= opts.maxLength) return full;

  const footer = `\nPágina do evento: ${opts.eventUrl}`;
  const budget = Math.max(80, opts.maxLength - footer.length - 4);
  return `${full.slice(0, budget).trimEnd()}...${footer}`;
}

export interface ResolvedEventLinks {
  eventUrl: string;
  mapsUrl?: string;
  onlineUrl?: string;
  onlineLabel?: string;
  googleCalendarUrl: string;
  outlookCalendarUrl: string;
  calendarLocation: string;
  descriptionText: string;
}

export function resolveEventLinks(
  ev: EventData,
  site?: URL | string,
  nowMs: number = Date.now(),
): ResolvedEventLinks {
  const eventUrl = buildCanonicalUrl(`eventos/${ev.slug}/`, site);
  const displayStatus = getEventDisplayStatus(ev, nowMs);
  const isActive = displayStatus !== 'CANCELLED' && displayStatus !== 'ENDED';

  let mapsUrl: string | undefined;
  if (ev.modality !== 'online') {
    if (ev.location_url) {
      mapsUrl = ev.location_url;
    } else if (!PLACEHOLDER_LOCATION_RE.test(ev.location)) {
      const query = /londrina/i.test(ev.location)
        ? ev.location
        : `${ev.location}, Londrina, PR, Brasil`;
      const maps = new URL('https://www.google.com/maps/search/');
      maps.searchParams.set('api', '1');
      maps.searchParams.set('query', query);
      mapsUrl = maps.href;
    }
  }

  const onlineUrl = ev.modality !== 'presencial' && ev.online_url ? ev.online_url : undefined;
  const activeOnlineUrl = isActive ? onlineUrl : undefined;
  const onlineLabel = activeOnlineUrl ? getOnlineLabel(activeOnlineUrl) : undefined;

  const calendarLocation =
    ev.modality === 'online' && activeOnlineUrl
      ? `${ev.location} — ${activeOnlineUrl}`
      : ev.location;

  const descriptionText = buildEventDescription(ev, {
    eventUrl,
    mapsUrl,
    onlineUrl: activeOnlineUrl,
  });

  const shortDetails = buildEventDescription(ev, {
    eventUrl,
    mapsUrl,
    onlineUrl: activeOnlineUrl,
    maxLength: 1400,
  });

  // Google Calendar (preserva "/" literal entre as datas UTC)
  const gUrl = new URL('https://calendar.google.com/calendar/render');
  gUrl.searchParams.set('action', 'TEMPLATE');
  gUrl.searchParams.set('text', ev.title);
  gUrl.searchParams.set('ctz', 'America/Sao_Paulo');
  gUrl.searchParams.set('location', calendarLocation);
  gUrl.searchParams.set('details', shortDetails);
  gUrl.searchParams.set('sprop', 'website:londrinahackerclub.com.br');
  const datesParam = `${formatCompactUtc(ev.start_at)}/${formatCompactUtc(ev.end_at)}`;
  const googleCalendarUrl = `${gUrl.href}&dates=${datesParam}`;

  // Outlook Web / Live
  const oUrl = new URL('https://outlook.live.com/calendar/0/deeplink/compose');
  oUrl.searchParams.set('path', '/calendar/action/compose');
  oUrl.searchParams.set('rru', 'addevent');
  oUrl.searchParams.set('subject', ev.title);
  oUrl.searchParams.set('startdt', formatIsoUtcNoMs(ev.start_at));
  oUrl.searchParams.set('enddt', formatIsoUtcNoMs(ev.end_at));
  oUrl.searchParams.set('allday', 'false');
  oUrl.searchParams.set('location', calendarLocation);
  oUrl.searchParams.set('body', shortDetails);

  return {
    eventUrl,
    mapsUrl,
    onlineUrl: activeOnlineUrl,
    onlineLabel,
    googleCalendarUrl,
    outlookCalendarUrl: oUrl.href,
    calendarLocation,
    descriptionText,
  };
}
