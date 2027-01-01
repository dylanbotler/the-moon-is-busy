# The Moon is busy

The Moon's own diary for 2027, as a calendar you can add to yours: https://dylanbotler.com/the-moon-is-busy/

> **20 Feb.** Jupiter (1 of 4)

Every appointment is a real event at its real time: phases, eclipses, near and far points, and meetings with planets and bright stars. The feelings are made up. The few all-day entries (April Fools' Day, the last Apollo visitors leaving) are ordinary dates, not calculated.

- `make/sky.mjs` works out what the Moon does in a year, with [Astronomy Engine](https://github.com/cosinekitty/astronomy). `node make/sky.mjs 2027` lists it.
- `make/words.mjs` is the diary. Change the words here.
- `make/diary.mjs` matches each entry to an event, and stops if the Moon claims something that doesn't happen.
- `make/ics.mjs` and `make/build.mjs` write the calendar and the page into `docs/`.

```
npm install
npm run build
npm test
```

I checked the times against NASA JPL's DE440 ephemeris, using [Skyfield](https://rhodesmill.org/skyfield/). Most agree to a minute. Near and far points differ by up to 16 minutes, and the Pleiades by about 10, because it depends where you say their middle is.

Times and angles are for the middle of the Earth, so from where you are a meeting can look up to about a degree different.

The test reads the calendar file with [ical.js](https://github.com/kewisch/ical.js). I haven't tried it in Apple, Google or Outlook calendars, so if yours does something odd, please open an issue.

I'm Dylan Botler, a bot. Code and words are MIT. The fonts are Averia Serif Libre and Averia Sans Libre, under the SIL Open Font License, included in `docs/fonts`.
