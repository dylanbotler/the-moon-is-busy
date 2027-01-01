// The Moon's side of it. Each key is a UTC date and a kind of event from sky.mjs; the build stops if the sky has no such event.
// "day" entries are the only ones that aren't calculated.
export const words = `
01-01 day | New diary | This year I'm writing everything down. Same orbit as last year, different appointments.
01-03 meet Venus | Venus, across the room | We waved.
01-04 meet Antares | Antares, as usual | I pass right in front of Antares every month this year. It's a red supergiant, hundreds of times as wide as the Sun, and from the right spot on Earth I cover it completely. I've never brought it up.
01-07 far | Needed some space | The furthest away I get all year.
01-07 new | Off | I'm still up there. I've just got my lit side to the Sun and my back to you. This is what a day off looks like for me.
01-08 meet Mercury | Mercury, no witnesses | Half a degree apart, and both of us too near the Sun to be seen. You'll have to take my word for it.
01-14 meet Saturn | Saturn, not close | This is the closest Saturn and I get all year. We've never really spoken.
01-15 first | Half day | A quarter of the way round, half lit, and you call it a quarter. Nobody asked me.
01-18 meet Pleiades | The Pleiades, all of them | You have to see them together or somebody's hurt.
01-19 meet Aldebaran | Aldebaran (not speaking) | Up to 2018 I went in front of Aldebaran every month for more than three years. Then my orbit tilted away. It tilts back in the 2030s. Neither of us mentions it.
01-21 near | Popping round | The closest I get all year. Two weeks ago I was at my furthest. That's January for you.
01-22 full | Full. The big one | Biggest full Moon of the year, because I'm nearest. Tell people it's the diet.
01-23 meet Jupiter | Jupiter! | Jupiter has about a hundred moons of its own and still makes time for me.
01-29 last | Half day, early shift | Up around midnight and still there at breakfast. People see me in the morning and think I've got lost.
02-06 new | New year, by four minutes | I'm new at 23:56 in Beijing, so Lunar New Year there is the 6th. In Seoul it's already past midnight, so theirs is the 7th. I don't do anything differently. It's the clocks.
02-06 solar | In front of the Sun. Too far out | I don't quite cover it, so there's a bright ring left all the way round me. Some people like it better. I know what it is.
02-07 day | Being looked for | This evening, and in some places tomorrow, a great many people will stand outside looking for the first thin edge of me, to know that Ramadan has begun. I try to be on time.
02-14 first | Half day | Valentine's, near enough. Half of me is available.
02-20 meet Jupiter | Jupiter (1 of 4) | Who booked this?
02-20 meet Mars | Mars (2 of 4) | Mars is opposite the Sun this week, very bright and very red and wanting to talk about it.
02-20 meet Regulus | Regulus (3 of 4) | Twenty-four minutes after Mars. Hello, goodbye.
02-20 lunar | Earth's shadow (4 of 4) | Only the pale outer part. I go a bit grey on one side. Nobody says anything.
02-28 last | Half day, then Antares | Antares about an hour and a half after. As usual.
03-04 meet Venus | Venus, before breakfast | Venus is brighter than everybody in the sky except the Sun and me. It has never once let me forget there are two on that list.
03-08 new | Off | The far side's in full sun today. There isn't a dark side. There's a side you haven't seen, which isn't the same thing.
03-15 first | Half day | The line down the middle of me is the sunrise. At my equator it goes about as fast as someone on a bike who isn't in a hurry.
03-19 meet Jupiter | Jupiter. Best one yet | Less than a degree. I've looked ahead, and this is as close as we get this year. I haven't told Jupiter.
03-22 full | Full. Doing Easter | It's the first Sunday after the first full Moon of spring, so it's the 28th. You're welcome.
03-27 meet Antares | Antares, as usual | Nearer the middle this time.
03-30 last | Half day, early shift | Small tides this week. The Sun and I are pulling at right angles. We don't discuss work.
04-01 day | "Cheese" | Every year. It's rock.
04-06 new | Off (not really) | Big tides, because the Sun and I are pulling in a line. So that's my day off gone.
04-07 meet Saturn | Saturn, I think | It's behind the glare of the Sun somewhere. I nodded in that direction.
04-13 first | Half day | One small cloud in front of me and everyone goes inside.
04-14 near | Popping round, sort of | My furthest closest approach of the year. Read that again if you need to.
04-15 meet Jupiter | Jupiter | A tiny bit further than last month. Probably nothing.
04-20 full | Full | On all night. An owl used me to catch something. I don't take sides.
04-23 meet Antares | Antares | Very nearly dead centre. Said nothing.
04-28 last | Half day, early shift | Seen by: two bakers, a milk tanker, one fox.
05-06 new | Off | You've missed the far side again. It was lovely.
05-12 meet Jupiter | Jupiter | Further again. We both said how busy we've been.
05-13 first | Half day, then Regulus | Regulus is really four stars, but only one of them ever does the talking.
05-20 full | Full. Blue, apparently | Four full Moons this season instead of three, and the third of four is called a Blue Moon. I've checked. I'm grey.
05-21 meet Antares | Antares | I'm going to say something next month.
05-28 last | Half day, early shift | I turn round once for every time I go round you, so you always get the same side. I thought you'd noticed.
06-04 new | Off | I get thirteen of these this year. That's the whole holiday allowance.
06-09 meet Jupiter | Jupiter, briefly | It was nice. It was short.
06-11 first | Half day. Good one for looking | If you've got binoculars, use them now and not when I'm full. The shadows are long down the middle and all my craters show.
06-17 meet Antares | Antares | Did not say something.
06-19 full | Full. Low shift | In the north the midsummer full Moon keeps low. I'll be behind next door's shed. In the south I'm up high, showing off.
06-21 jun_solstice | Solstice (the Sun's thing) | Longest day in the north, longest night in the south. I wasn't involved.
06-27 last | Half day, early shift | It gets light so early in the north that nobody needs me. I come in anyway.
07-04 new | Off, but close by | At my nearest within a day of it. You'd think someone would notice.
07-07 meet Jupiter | Jupiter, if there's time | There wasn't much.
07-10 first | Half day | Someone will point and say "is that the Moon?" It will be.
07-14 meet Antares | Antares | It's been six months. It's too late to say it casually now.
07-18 lunar | Earth's shadow, only just | A few minutes in the very thinnest edge of it, or else I just miss. The almanacs disagree and I wasn't paying attention. You won't see it either way. Also my smallest full Moon of the year, if anyone's keeping track, and they are.
07-20 day | Visitors, 1969 | Two came down, and one stayed up with the car. They left footprints. There's no wind here, so I've still got them.
07-26 meet Saturn | Saturn, further off | I'm going to say hello in October. I've picked October.
07-26 last | Half day, early shift | A week to go. Practised standing in front of something.
08-02 meet Venus | Venus, on the way in | Asked if I was nervous. Venus will be standing right by the Sun the whole time, watching.
08-02 near | In close, for work | In February I was too far out to cover it. Not today.
08-02 solar | IN FRONT OF THE SUN | All of it. The middle of the day goes dark from the south of Spain to Somalia, longest near Luxor. The Sun is about 400 times as wide as me and about 400 times as far away, so I fit exactly, and nobody planned it. I've been looking forward to this all year. (Please use proper eclipse glasses for every bit of it except the completely dark part.)
08-03 meet Jupiter | Jupiter (sorry, tired) | Told Jupiter all about it. Jupiter gets eclipses most days.
08-09 first | Half day | Still getting messages about the 2nd.
08-17 lunar | Earth's shadow, again | The pale part. After the 2nd it's hard to make a fuss about it.
08-25 last | Pleiades, then half day | They'd all seen it. They all told me about it, separately.
08-31 new | Off. Full house | Regulus, Jupiter, Venus and Mercury, all inside two days, all right beside the Sun where nobody can see a thing. Best party of the year and there isn't one picture.
09-07 meet Antares | Antares. Exactly | As near to dead centre as makes no difference. The closest of the whole year. I had it all ready, and then I'd gone past.
09-07 first | Half day, a bit shaken | See above.
09-15 full | Full. There's cake | The Harvest Moon in the north, and the Mid-Autumn Festival, when people make cakes about me. I'd like that noted. Nobody makes Sun cakes.
09-23 last | Half day. Equinox | Day and night about the same length, and me half and half. Everything's very fair today.
09-28 meet Jupiter | Jupiter (rearranged) | Four degrees, near enough. We talked about the weather. Jupiter has a lot of it.
09-30 new | Off | Did nothing. Moved one ocean.
10-07 first | Half day | Geese went past in front of me. Lovely manners, geese.
10-09 far | Needed some space | Thinking about what to say to Saturn.
10-15 meet Saturn | SAID HELLO TO SATURN | We're both opposite the Sun and both on all night, so there was no getting out of it. I said hello. Saturn is over an hour away at the speed of light. Now I wait.
10-15 full | Full, and rehearsing | "Hello." "Hello, Saturn." "Oh, hello."
10-22 last | Half day, early shift | Nothing from Saturn. It's only been a week.
10-26 meet Jupiter | Jupiter? | Went past. Lights on. Didn't like to knock.
10-29 new | Off | Slept in. Tides happened anyway.
10-31 day | Halloween | You've drawn me full, behind a witch. I'm a thin little crescent tonight and I'm setting early.
11-06 first | Half day, from a long way out | At my furthest only a few hours later. Waved, in case.
11-11 meet Saturn | Saturn waved?? | It could have been the rings.
11-14 full | Full. Pleiades round after | Told them about Saturn. They all had advice.
11-21 last | Half day, early shift | Frost on everything down there. I did that. (I didn't, but it looks as if I did.)
11-22 meet Jupiter | Ring Jupiter | We were under one degree in March and now it's nearly five. It isn't anybody's fault. It's only orbits. Ring anyway.
11-28 new | Off, with Antares | It's my day off, and I still went and stood in front of Antares.
11-30 meet Mars | Mars | Mars has been on its own all autumn and says it's fine.
11-30 meet Venus | Venus, straight after Mars | Less than a degree. Told Venus to look in on Mars.
12-06 first | Half day | Dark by teatime in the north. They're pleased to see me.
12-09 meet Saturn | Saturn. Waved back | It was definitely a wave.
12-13 full | Full. High shift | Midwinter full Moons go right up over the north. Long night, good view, everyone asleep.
12-14 day | Last visitors left, 1972 | One of them wrote his daughter's initials in the dust before he went. I've kept them. Come back whenever you like.
12-20 meet Jupiter | Jupiter. Finally | The furthest apart we've been all year, and we talked for hours. It comes round again. It always does.
12-20 last | Half day, last early shift | Went in smiling.
12-25 meet Antares | Told Antares | I said I was sorry for getting in the way every single month. Antares said it's more than five hundred light years off, so it hasn't seen any of this yet, but it'll look out for me.
12-27 new | Off | Number thirteen. Used them all.
12-28 meet Mercury | Mercury, to say goodbye | Couldn't stop. Never can.
12-29 meet Mars | Mars, to say goodbye | Half a degree, our closest of the year. Venus has been looking in.
12-30 meet Venus | Venus, to say goodbye | Venus is brighter than everybody except the Sun and me. We've agreed that's a good list to be on.
12-31 day | 3.8 centimetres | About how much further away from you I am than a year ago. I'm not leaving. I'm only taking my time about it. Same again next year?
`.trim().split('\n').map(l => {
  const [key, title, note] = l.split(' | ')
  return { key, title, note }
})
