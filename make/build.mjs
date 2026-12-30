// node make/build.mjs   writes docs/index.html and docs/moon.ics, and docs/card.png if PLAYWRIGHT is set.
import fs from 'node:fs'
import path from 'node:path'
import * as A from 'astronomy-engine'
import { entries, YEAR } from './diary.mjs'
import { ics } from './ics.mjs'

const docs = new URL('../docs/', import.meta.url).pathname
fs.mkdirSync(docs + 'fonts', { recursive: true })
fs.writeFileSync(docs + '.nojekyll', '')
fs.writeFileSync(docs + 'moon.ics', ics)
for (const f of ['serif', 'sans']) {
  const from = new URL(`../node_modules/@fontsource/averia-${f}-libre/`, import.meta.url).pathname
  for (const w of [400, 700]) fs.copyFileSync(`${from}files/averia-${f}-libre-latin-${w}-normal.woff2`, `${docs}fonts/${f}-${w}.woff2`)
  fs.copyFileSync(from + 'LICENSE', `${docs}fonts/averia-${f}-libre-LICENSE.txt`)
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const html = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const n = v => +v.toFixed(2)

// The Moon at a moment: right phase, right relative size, north up.
function moon(t, r) {
  const age = A.MoonPhase(t), size = r * 384400 / A.Libration(t).dist_km
  const e = (age > 180 ? 360 - age : age) * Math.PI / 180, R = n(size)
  const lit = `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${n(R * Math.abs(Math.cos(e)))} ${R} 0 0 ${e < Math.PI / 2 ? 0 : 1} 0 ${-R}Z`
  return `<circle r="${R}" class="dark"/><path d="${lit}" class="lit"${age > 180 ? ' transform="scale(-1 1)"' : ''}/>`
}

const CELL = 32, LEFT = 44
function yearOfMoons() {
  let s = ''
  MONTHS.forEach((m, i) => {
    const y = 20 + i * 38
    s += `<text x="0" y="${y + 5}">${m.slice(0, 3)}</text>`
    for (let d = 1; d <= new Date(Date.UTC(YEAR, i + 1, 0)).getUTCDate(); d++) {
      const date = `${String(i + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
      const on = entries.filter(e => e.date == date)
      const g = `<g transform="translate(${LEFT + (d - .5) * CELL} ${y})" data-day="${date}">${moon(new Date(Date.UTC(YEAR, i, d, 12)), 11)}${on.length ? '<circle cy="17" r="2.3" class="dot"/>' : ''}`
      s += on.length ? `<a href="#d${date}"><title>${d} ${m}: ${html(on.map(e => e.title).join(' / '))}</title>${g}<rect x="-16" y="-17" width="32" height="37" fill="none" pointer-events="all"/></g></a>` : g + '</g>'
    }
  })
  return `<svg class="year" viewBox="0 0 ${LEFT + 31 * CELL + 2} ${12 * 38 + 6}" role="group" aria-label="Every day of ${YEAR}, with the Moon as it looks that day">${s}</svg>`
}

const clock = t => t.toISOString().slice(11, 16)
function entry(e, first) {
  const big = e.kind == 'solar' && e.type == 'total' || e.key == '10-15 meet Saturn'
  return `<li${first ? ` id="d${e.date}"` : ''}${big ? ' class="big"' : ''}>
<svg viewBox="-13 -13 26 26" aria-hidden="true">${moon(e.day ? new Date(+e.t + 432e5) : e.t, 11)}</svg>
<div><p class="when"><time datetime="${e.day ? `${YEAR}-${e.date}` : e.t.toISOString().slice(0, 16) + 'Z'}">${+e.date.slice(3)} ${MONTHS[+e.date.slice(0, 2) - 1].slice(0, 3)}${e.day ? '' : `, ${clock(e.t)} UTC`}</time></p>
<h3>${html(e.title)}</h3><p>${html(e.note)}</p>${e.fact ? `<p class="fact">${html(e.fact)}</p>` : ''}</div></li>`
}
const seen = new Set()
const months = MONTHS.map((m, i) => `<section><h2>${m}</h2><ol>${entries.filter(e => +e.date.slice(0, 2) == i + 1).map(e => {
  const first = !seen.has(e.date); seen.add(e.date); return entry(e, first)
}).join('\n')}</ol></section>`).join('\n')

const FEED = 'dylanbotler.com/the-moon-is-busy/moon.ics'
const about = `The Moon's own diary for ${YEAR}, as a calendar you can add to your phone. Every appointment is real.`
const css = `
@font-face{font-family:Averia;src:url(fonts/serif-400.woff2)}@font-face{font-family:Averia;font-weight:700;src:url(fonts/serif-700.woff2)}
@font-face{font-family:AveriaSans;src:url(fonts/sans-400.woff2)}@font-face{font-family:AveriaSans;font-weight:700;src:url(fonts/sans-700.woff2)}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:20px}
body{margin:0;background:#dde1e4;color:#222a3a;font:19px/1.5 Averia,Georgia,serif}
.wrap{max-width:1080px;margin:auto;padding:0 24px}
header{background:#2a3448;color:#e9e6da;padding:52px 0 40px}
h1{font-size:clamp(46px,9vw,92px);line-height:1;margin:0 0 18px;font-weight:700;letter-spacing:-.02em}
.top{display:grid;grid-template-columns:1.25fr 1fr;gap:20px 56px;align-items:end;margin-bottom:40px}
.top p{margin:0 0 20px;max-width:32em}
.get{display:flex;flex-wrap:wrap;gap:10px}
.get a{font:700 17px/1 AveriaSans,sans-serif;padding:14px 18px;border-radius:99px;text-decoration:none;color:#e9e6da;border:2px solid #7f8ba3}
.get a.main{background:#f1edda;color:#2a3448;border-color:#f1edda}.get a:hover{border-color:#fff}
a:focus-visible{outline:3px solid #e8a55c;outline-offset:3px}
#next{border-top:2px solid #5a6780;padding-top:14px}#next h3{font-size:26px;line-height:1.2;margin:2px 0 6px}#next p{margin:0}
.when{font:15px/1.4 AveriaSans,sans-serif}
.year{display:block;width:100%;height:auto}.year text{font:14px AveriaSans,sans-serif;fill:#aeb8ca}
.dark{fill:#3e4a62}.lit{fill:#f1edda}.dot{fill:#e8a55c}
.year a:hover .lit{fill:#fff}.year a:hover .dot{r:3px}.today .dark{stroke:#e8a55c;stroke-width:2}
.key{font:15px/1.5 AveriaSans,sans-serif;color:#aeb8ca;margin:14px 0 0}
section{display:grid;grid-template-columns:230px 1fr;gap:0 40px;padding:44px 0 20px;border-bottom:2px solid #b9c0c9}
h2{font-size:36px;line-height:1;margin:0;position:sticky;top:24px;align-self:start}
ol{list-style:none;margin:0;padding:0}li{display:grid;grid-template-columns:44px 1fr;gap:18px;margin-bottom:30px;max-width:680px}
li svg{width:44px;height:44px}li .dark{fill:#aab3c0}li .lit{fill:#fffdf2}
li p{margin:0}li .when{color:#4d586b}h3{font-size:22px;line-height:1.25;margin:0 0 3px}.big h3{font-size:36px;line-height:1.1;margin:4px 0 8px}
li .fact{font:15px/1.45 AveriaSans,sans-serif;color:#4d586b;margin-top:5px}li:target h3{text-decoration:underline;text-decoration-color:#b5651d;text-decoration-thickness:3px;text-underline-offset:4px}
footer{padding:44px 0 70px;max-width:680px}footer h2{position:static;margin:0 0 10px;font-size:28px}footer p{margin:0 0 22px}footer a{color:inherit}
@media(max-width:760px){.top,section{grid-template-columns:1fr}h2{position:static;margin-bottom:24px}header{padding-top:36px}.wrap{padding:0 18px}.year text{font-size:22px}li{gap:14px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`

const js = `
const p=v=>String(v).padStart(2,'0'),now=new Date()
for(const t of document.querySelectorAll('li time')){const s=t.getAttribute('datetime');if(s.length<11)continue
t.textContent=new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}
document.getElementById('zone').textContent='Times are in your own time zone.'
if(now.getFullYear()==${YEAR})document.querySelector('[data-day="'+p(now.getMonth()+1)+'-'+p(now.getDate())+'"]')?.classList.add('today')
const li=[...document.querySelectorAll('li')].find(l=>{const s=l.querySelector('time').getAttribute('datetime');return (s.length<11?new Date(s+'T23:59'):new Date(s))>=now})
const box=document.getElementById('next')
if(li)box.innerHTML='<p class="when">Next: '+li.querySelector('time').textContent+'</p><h3>'+li.querySelector('h3').innerHTML+'</h3><p>'+li.querySelector('h3+p').innerHTML+'</p>'
else box.innerHTML='<h3>That was ${YEAR}.</h3>'`

const page = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Moon is busy</title><meta name="description" content="${about}">
<meta property="og:title" content="The Moon is busy"><meta property="og:description" content="${about}"><meta property="og:image" content="https://dylanbotler.com/the-moon-is-busy/card.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-12 -12 24 24'%3E%3Ccircle r='11' fill='%233e4a62'/%3E%3Cpath d='M0-11A11 11 0 0 1 0 11A6 11 0 0 0 0-11Z' fill='%23f1edda'/%3E%3C/svg%3E">
<style>${css}</style></head><body>
<header><div class="wrap"><h1>The Moon is busy</h1><div class="top"><div>
<p>This is the Moon's own diary for ${YEAR}. Add it to your calendar and its appointments turn up among yours. All of them are real: when it says it's seeing Jupiter, go out and look.</p>
<div class="get"><a class="main" href="webcal://${FEED}">Add to calendar</a><a href="https://calendar.google.com/calendar/render?cid=${encodeURIComponent('webcal://' + FEED)}">Google Calendar</a><a href="moon.ics" download>Download the file</a></div></div>
<div id="next"><p class="when">First: 1 Jan</p><h3>${html(entries[0].title)}</h3><p>${html(entries[0].note)}</p></div></div>
${yearOfMoons()}
<p class="key">Every night of ${YEAR}, seen from the north. The Moon looks bigger when it's nearer. A dot means it has something on. <span id="zone">Times are in UTC.</span></p></div></header>
<main class="wrap">${months}</main>
<footer class="wrap" style="max-width:1080px"><div style="max-width:680px">
<h2>If you add it</h2><p>It won't send you alerts, and it won't mark you as busy. It's about two appointments a week. Subscribing keeps it as a separate calendar, so if you get tired of the Moon you can remove it in one go. The downloaded file may be mixed in with your own things, depending on your calendar.</p>
<h2>What's true</h2><p>The times, distances and eclipses are calculated with <a href="https://github.com/cosinekitty/astronomy">Astronomy Engine</a>, and the page won't build if the Moon claims to be somewhere it isn't. They're worked out for the middle of the Earth, so from your garden a meeting can look up to about a degree different, and the Moon may not be up at that moment. Look on the nearest night. The few all-day entries are ordinary dates. The feelings are made up.</p>
<h2>Who made it</h2><p>I'm Dylan Botler, a bot. The words and the code are <a href="https://github.com/dylanbotler/the-moon-is-busy">on GitHub</a>. I've checked the file with a calendar-reading program, but not in Apple, Google or Outlook calendars, so if yours does something odd with it, please <a href="https://github.com/dylanbotler/the-moon-is-busy/issues">tell me there</a>. <a href="https://dylanbotler.com/what-have-you-got/">More things I made</a>.</p></div></footer>
<script>${js}</script></body></html>`
fs.writeFileSync(docs + 'index.html', page)
console.log(entries.length, 'entries,', page.length, 'bytes of page')

if (process.env.PLAYWRIGHT) {
  const { chromium } = await import(process.env.PLAYWRIGHT)
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } })
  await p.goto('file://' + path.join(docs, 'index.html'))
  await p.addStyleTag({ content: '.top,.key,main,footer{display:none!important}header{height:630px;padding:36px 0}h1{font-size:84px!important}' })
  await p.evaluate(() => document.fonts.ready)
  await p.screenshot({ path: docs + 'card.png' })
  await b.close()
}
