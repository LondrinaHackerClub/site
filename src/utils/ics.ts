export interface IcsEvent {
  title: string;
  slug: string;
  start_at: string;
  end_at: string;
  updated_at?: string;
  location: string;
  description: string;
  status: 'CONFIRMED' | 'TENTATIVE' | 'CANCELLED';
  rsvp_url?: string;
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

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildIcsCalendar(events: IcsEvent[]): string {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Londrina Hacker Clube//Calendario 043//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Londrina Hacker Clube (LHC)',
    'X-WR-TIMEZONE:America/Sao_Paulo',
  ];

  for (const ev of events) {
    const dtStamp = formatIcsUtc(ev.updated_at || ev.start_at);
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${ev.slug}@londrinahackerclub.com.br`);
    lines.push(`DTSTAMP:${dtStamp}`);
    lines.push(`DTSTART:${formatIcsUtc(ev.start_at)}`);
    lines.push(`DTEND:${formatIcsUtc(ev.end_at)}`);
    if (ev.updated_at) {
      lines.push(`LAST-MODIFIED:${formatIcsUtc(ev.updated_at)}`);
    }
    lines.push(`SUMMARY:${escapeIcs(ev.title)}`);
    lines.push(`LOCATION:${escapeIcs(ev.location)}`);
    lines.push(`DESCRIPTION:${escapeIcs(ev.description)}`);
    lines.push(`STATUS:${ev.status}`);
    if (ev.rsvp_url) {
      lines.push(`URL:${ev.rsvp_url}`);
    }
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}
