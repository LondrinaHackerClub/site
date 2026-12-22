import { getEventDisplayStatus, resolveEventLinks, type EventData } from './events';

const utf8 = new TextEncoder();

function stripCtl(text: string): string {
  return String(text ?? '').replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '');
}

function sanitizeIcsUri(uri: string): string {
  return stripCtl(uri).trim();
}

function formatIcsUtc(iso: string): string {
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

export function escapeIcsText(text: string): string {
  return String(text ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\\\\n/g, '\\n');
}

export function foldIcsLine(line: string, maxOctets = 75): string {
  if (utf8.encode(line).length <= maxOctets) return line;
  const out: string[] = [];
  let current = '';
  let bytes = 0;

  for (const cp of line) {
    const cpBytes = utf8.encode(cp).length;
    if (bytes + cpBytes > maxOctets && current.length > 0) {
      out.push(current);
      current = ` ${cp}`;
      bytes = 1 + cpBytes;
    } else {
      current += cp;
      bytes += cpBytes;
    }
  }
  if (current.length > 0) out.push(current);
  return out.join('\r\n');
}

export function buildIcsCalendar(events: EventData[], site?: URL | string): string {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Londrina Hacker Clube//Calendario 043//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Londrina Hacker Clube (LHC)',
    'X-WR-TIMEZONE:America/Sao_Paulo',
  ];

  const nowMs = Date.now();

  for (const ev of events) {
    const links = resolveEventLinks(ev, site, nowMs);
    const displayStatus = getEventDisplayStatus(ev, nowMs);
    const dtStamp = formatIcsUtc(ev.updated_at || ev.start_at);
    const safeUrl = sanitizeIcsUri(links.eventUrl);

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${stripCtl(ev.slug)}@londrinahackerclub.com.br`);
    lines.push(`DTSTAMP:${dtStamp}`);
    lines.push(`DTSTART:${formatIcsUtc(ev.start_at)}`);
    lines.push(`DTEND:${formatIcsUtc(ev.end_at)}`);
    if (ev.updated_at) {
      lines.push(`LAST-MODIFIED:${formatIcsUtc(ev.updated_at)}`);
    }
    lines.push(`SUMMARY:${escapeIcsText(ev.title)}`);
    lines.push(`LOCATION:${escapeIcsText(links.calendarLocation)}`);
    lines.push(`DESCRIPTION:${escapeIcsText(links.descriptionText)}`);
    lines.push(`URL:${safeUrl}`);
    if (links.onlineUrl && displayStatus !== 'CANCELLED' && displayStatus !== 'ENDED') {
      lines.push(`CONFERENCE;VALUE=URI;FEATURE=VIDEO:${sanitizeIcsUri(links.onlineUrl)}`);
    }
    if (ev.tags && ev.tags.length > 0) {
      lines.push(`CATEGORIES:${ev.tags.map(escapeIcsText).join(',')}`);
    }
    lines.push(`STATUS:${ev.status}`);
    lines.push(`TRANSP:${ev.status === 'CANCELLED' ? 'TRANSPARENT' : 'OPAQUE'}`);
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return `${lines.map((line) => foldIcsLine(line)).join('\r\n')}\r\n`;
}
