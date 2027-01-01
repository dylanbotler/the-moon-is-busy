// Puts the Moon's words onto the real events, and adds a plain line saying what each one is.
import * as A from 'astronomy-engine'
import { year } from './sky.mjs'
import { words } from './words.mjs'

export const YEAR = 2027
const km = n => Math.round(n).toLocaleString('en-GB') + ' km'
const deg = d => (d < 0.1 ? d.toFixed(2) : d.toFixed(1)) + '°'
const about = days => 'about ' + Math.round(days * 2880) / 2 + ' minutes'

function fact(e) {
  switch (e.kind) {
    case 'new': return 'New Moon.'
    case 'first': return 'First quarter: up in the afternoon and evening.'
    case 'full': return 'Full Moon.'
    case 'last': return 'Last quarter: up from about midnight until about midday.'
    case 'near': return `Perigee, the nearest point of this orbit: ${km(e.km)}.`
    case 'far': return `Apogee, the furthest point of this orbit: ${km(e.km)}.`
    case 'jun_solstice': return 'June solstice.'
    case 'solar': {
      const local = A.SearchLocalSolarEclipse(A.MakeTime(new Date(+e.t - 864e5)), new A.Observer(e.lat, e.lon, 0))
      e.long = about(local.total_end.time.ut - local.total_begin.time.ut)
      return `${e.type == 'total' ? 'Total' : 'Annular'} eclipse of the Sun. The time is the middle of it, when it's ${e.type == 'total' ? 'total' : 'a ring'} for ${e.long} at ${Math.abs(e.lat).toFixed(1)}°${e.lat < 0 ? 'S' : 'N'} ${Math.abs(e.lon).toFixed(1)}°${e.lon < 0 ? 'W' : 'E'}. Never look at the Sun without proper eclipse glasses.`
    }
    case 'lunar': return e.half
      ? `Full Moon, and a penumbral eclipse of the Moon lasting about ${Math.round(e.half / 30)} hours. It's faint.`
      : "Full Moon, at the very edge of the Earth's outer shadow. NASA lists it as an eclipse and some almanacs don't. Too slight to see."
    case 'meet': {
      const who = e.who == 'Pleiades' ? 'the Pleiades' : e.who
      const cover = e.deg < 0.9 ? (e.who == 'Pleiades' ? ' From some places it covers some of them.' : ` From some places it covers ${who}.`) : ''
      const seen = e.sun < 12 ? ' Too near the Sun to see.' : e.sun < 165 ? (e.up == 'evening' ? ' Evening sky.' : ' Morning sky.') : ' Up all night.'
      return `The Moon passes ${deg(e.deg)} from ${who}.${cover}${seen}`
    }
  }
}

const events = year(YEAR)
for (const e of events) if (e.kind == 'meet') e.up = A.MoonPhase(e.t) < 180 ? 'evening' : 'morning'

export const entries = words.map(w => {
  const [date, ...rest] = w.key.split(' ')
  const kind = rest.join(' ')
  if (kind == 'day') return { ...w, date, kind, day: true, t: new Date(`${YEAR}-${date}T00:00:00Z`) }
  const found = events.filter(e => e.t.toISOString().slice(5, 10) == date && [e.kind, e.who].filter(Boolean).join(' ') == kind)
  if (found.length != 1) throw new Error(`"${w.key}" matches ${found.length} events`)
  const e = found[0]
  e.used = true
  return { ...w, ...e, date, fact: fact(e), dist: km(A.Libration(e.t).dist_km) }
}).sort((a, b) => a.date.localeCompare(b.date) || !!b.day - !!a.day || a.t - b.t)

// Every phase of the year has to be in the diary. An eclipse counts as that full or new Moon.
for (const e of events) {
  if (!['new', 'first', 'full', 'last', 'solar', 'lunar'].includes(e.kind) || e.used) continue
  const eclipse = { full: 'lunar', new: 'solar' }[e.kind]
  if (eclipse && events.some(l => l.kind == eclipse && l.used && Math.abs(l.t - e.t) < 864e5)) continue
  throw new Error(`Nothing written for ${e.kind} on ${e.t.toISOString()}`)
}
export { events }
