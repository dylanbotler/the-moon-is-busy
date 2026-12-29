// The calendar file (RFC 5545): CRLF, lines folded at 75 bytes, commas and semicolons escaped.
import { entries, YEAR } from './diary.mjs'
const PAGE = 'https://dylanbotler.com/the-moon-is-busy/'
const esc = s => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n')
const stamp = t => t.toISOString().replace(/[-:]|\.\d+/g, '')
const fold = line => {
  let out = '', n = 0
  for (const c of line) {
    const b = Buffer.byteLength(c)
    if (n + b > 74) { out += '\r\n '; n = 1 }
    out += c; n += b
  }
  return out
}
const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//dylanbotler//The Moon is busy//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  'NAME:The Moon', 'X-WR-CALNAME:The Moon', `X-WR-CALDESC:${esc(`The Moon's own diary for ${YEAR}. ${PAGE}`)}`,
  'COLOR:slategray', 'X-APPLE-CALENDAR-COLOR:#66758F', 'REFRESH-INTERVAL;VALUE=DURATION:P7D', 'X-PUBLISHED-TTL:P7D']
for (const e of entries) {
  const id = e.key.toLowerCase().replace(/\W+/g, '-')
  lines.push('BEGIN:VEVENT', `UID:${YEAR}-${id}@the-moon-is-busy.dylanbotler.com`, 'DTSTAMP:20261230T000000Z')
  if (e.day) {
    const next = new Date(+e.t + 864e5)
    lines.push(`DTSTART;VALUE=DATE:${stamp(e.t).slice(0, 8)}`, `DTEND;VALUE=DATE:${stamp(next).slice(0, 8)}`)
  } else {
    // An eclipse of the Moon gets its real length. Everything else is a moment, so it gets half an hour to be readable.
    const half = (e.half || 0) * 6e4
    lines.push(`DTSTART:${stamp(new Date(+e.t - half))}`, `DTEND:${stamp(new Date(+e.t + (half || 18e5)))}`, `LOCATION:${esc(e.dist + ' away')}`)
  }
  lines.push(`SUMMARY:${esc(e.title)}`, `DESCRIPTION:${esc(e.note + (e.fact ? `\n\n(${e.fact})` : ''))}`, 'TRANSP:TRANSPARENT', 'END:VEVENT')
}
lines.push('END:VCALENDAR')
export const ics = lines.map(fold).join('\r\n') + '\r\n'
