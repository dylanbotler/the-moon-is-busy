// What the Moon really does in a year. Everything here is geocentric (seen from the middle of the Earth) and in UTC.
import * as A from 'astronomy-engine'

const HOUR = 1 / 24
// J2000 right ascension (hours), declination (degrees)
const STARS = {
  Pleiades: [3.7914, 24.105],
  Aldebaran: [4.59868, 16.5093],
  Regulus: [10.13953, 11.9672],
  Spica: [13.41988, -11.1613],
  Antares: [16.49013, -26.432],
}
const PLANETS = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']

const starVector = ([ra, dec], t) => A.VectorFromSphere(new A.Spherical(dec, ra * 15, 1), t)
const place = (name, t) => STARS[name] ? starVector(STARS[name], t) : A.GeoVector(A.Body[name], t, true)
export const apart = (name, t) => A.AngleBetween(A.GeoVector(A.Body.Moon, t, true), place(name, t))

// Closest approach: walk in hours, then narrow down.
function meetings(name, from, to) {
  const out = []
  const f = ut => apart(name, A.MakeTime(ut))
  let a = f(from.ut - 2 * HOUR), b = f(from.ut - HOUR)
  for (let u = from.ut; u < to.ut + HOUR; u += HOUR) {
    const c = f(u)
    if (b < a && b <= c && b < 12) {
      let lo = u - 2 * HOUR, hi = u
      while (hi - lo > 1 / 86400) {
        const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3
        f(m1) < f(m2) ? hi = m2 : lo = m1
      }
      const t = A.MakeTime((lo + hi) / 2)
      if (t.ut >= from.ut && t.ut < to.ut) out.push({
        kind: 'meet', who: name, t: t.date, deg: f(t.ut),
        sun: A.AngleFromSun(A.Body.Moon, t),
        lit: A.Illumination(A.Body.Moon, t).phase_fraction,
      })
    }
    a = b; b = c
  }
  return out
}

export function year(y) {
  const from = A.MakeTime(new Date(Date.UTC(y, 0, 1))), to = A.MakeTime(new Date(Date.UTC(y + 1, 0, 1)))
  const inside = t => t.ut >= from.ut && t.ut < to.ut
  const out = []
  for (let q = A.SearchMoonQuarter(from); inside(q.time); q = A.NextMoonQuarter(q))
    out.push({ kind: ['new', 'first', 'full', 'last'][q.quarter], t: q.time.date, km: A.Libration(q.time).dist_km })
  for (let p = A.SearchLunarApsis(from); inside(p.time); p = A.NextLunarApsis(p))
    out.push({ kind: p.kind ? 'far' : 'near', t: p.time.date, km: p.dist_km })
  for (let e = A.SearchGlobalSolarEclipse(from); inside(e.peak); e = A.NextGlobalSolarEclipse(e.peak))
    out.push({ kind: 'solar', type: e.kind, t: e.peak.date, lat: e.latitude, lon: e.longitude })
  for (let e = A.SearchLunarEclipse(from); inside(e.peak); e = A.NextLunarEclipse(e.peak))
    // A graze this slight has no agreed length, so it's a moment: half is 0.
    out.push({ kind: 'lunar', type: e.kind, t: e.peak.date, half: e.sd_penum < 30 ? 0 : e.sd_penum })
  for (const [k, t] of Object.entries(A.Seasons(y))) out.push({ kind: k, t: t.date })
  for (const n of [...PLANETS, ...Object.keys(STARS)]) out.push(...meetings(n, from, to))
  return out.sort((a, b) => a.t - b.t)
}

if (process.argv[1]?.endsWith('sky.mjs'))
  for (const e of year(+process.argv[2] || 2027)) {
    const { kind, t, ...r } = e
    console.log(t.toISOString().slice(5, 16), kind, Object.values(r).map(v => typeof v == 'number' ? +v.toFixed(2) : v).join(' '))
  }
