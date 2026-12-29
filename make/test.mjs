// Reads docs/moon.ics the way a calendar app would, and checks it against the diary.
import fs from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import ICAL from 'ical.js'
import { entries, events as sky, YEAR } from './diary.mjs'

const raw = fs.readFileSync(new URL('../docs/moon.ics', import.meta.url), 'utf8')
const cal = new ICAL.Component(ICAL.parse(raw))
const events = cal.getAllSubcomponents('vevent').map(c => new ICAL.Event(c))

test('lines end in CRLF and are at most 75 bytes', () => {
  assert.ok(raw.endsWith('\r\n'))
  assert.ok(!/[^\r]\n/.test(raw))
  for (const l of raw.split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75, l)
})
test('every entry is there, with its own words and time', () => {
  assert.equal(events.length, entries.length)
  events.forEach((v, i) => {
    const e = entries[i]
    assert.equal(v.summary, e.title)
    assert.ok(v.description.startsWith(e.note), v.description)
    assert.equal(v.startDate.year, YEAR)
    if (e.day) assert.ok(v.startDate.isDate)
    else { // a lunar eclipse is written from start to finish, around its middle
      const at = e.half ? (+v.startDate.toJSDate() + +v.endDate.toJSDate()) / 2 : +v.startDate.toJSDate()
      assert.ok(Math.abs(at - e.t) < 6e4, e.title)
    }
    assert.ok(v.endDate.compare(v.startDate) > 0)
  })
})
test('ids are all different', () => assert.equal(new Set(events.map(v => v.uid)).size, events.length))
test('it never nags and never marks anyone busy', () => {
  assert.ok(!raw.includes('VALARM'))
  for (const c of cal.getAllSubcomponents('vevent')) assert.equal(c.getFirstPropertyValue('transp'), 'TRANSPARENT')
})
test('the superlatives are true', () => {
  const day = e => e.t.toISOString().slice(5, 10)
  const by = (list, f) => list.toSorted((a, b) => f(a) - f(b)).map(day)
  const kind = k => sky.filter(e => e.kind == k)
  const met = who => sky.filter(e => e.kind == 'meet' && e.who == who)
  assert.equal(by(kind('far'), e => -e.km)[0], '01-07') // furthest away all year
  assert.equal(by(kind('near'), e => e.km)[0], '01-21') // closest all year
  assert.equal(by(kind('near'), e => -e.km)[0], '04-14') // furthest closest approach
  assert.equal(by(kind('full'), e => e.km)[0], '01-22') // biggest full Moon
  assert.equal(by(kind('full'), e => -e.km)[0], '07-18') // smallest full Moon
  assert.equal(kind('new').length, 13)
  assert.equal(by(met('Saturn'), e => e.deg)[0], '01-14')
  assert.equal(by(met('Jupiter'), e => e.deg)[0], '03-19')
  assert.equal(by(met('Jupiter'), e => -e.deg)[0], '12-20')
  assert.equal(by(met('Antares'), e => e.deg)[0], '09-07')
  assert.equal(by(met('Mars'), e => e.deg)[0], '12-29')
  assert.equal(new Set(met('Antares').map(e => day(e).slice(0, 2))).size, 12) // every single month
})
