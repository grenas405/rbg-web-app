# Changes

## 2026-06-10 — Initial release (adapted from deg-web-app)

- Cloned `grenas405/deg-web-app` (Dulcería El Girasol site) as the architectural base: Deno + JSR
  @std only, URLPattern router, pure-function views, zero third-party deps.
- Researched Rival Boxing Gym OKC (Yelp, Yahoo Local, Facebook): address 330 SW 25th St, OKC 73109;
  phone (405) 570-2617; email rivalboxinggymokc@hotmail.com; evening hours Mon–Fri, Sat 11 AM–1 PM,
  closed Sunday.
- Rebranded the data layer:
  - `src/data/business.ts` — gym facts, socials, `hoursToday()` (Central time), `formatHours()` with
    closed-day support (`DayHours.closed`).
  - `src/data/products.ts` → `src/data/programs.ts` — four training programs (Boxing Classes,
    Competition Team, Boxing Fitness, Private Training) with helpers.
- Reworked the API: `/api/products` → `/api/programs` (with `?id=` selector + 400 on unknown),
  `/api/business`, `/healthz` unchanged in shape.
- Redesigned the UI as a vintage fight poster: blood red + champion gold + chalk white on warm
  near-black; Big Shoulders Display + Barlow type; ring-rope dividers (replacing papel picado);
  corner-post hero with outlined poster caps; punch-combo marquee; interactive speed bag (replacing
  the piñata) — three taps rings the bell ("DING! DING! DING!") and ends the round with a spark
  burst; gym-creed section; gold visit section; `prefers-reduced-motion` support throughout.
- New SVG components: ring ropes, boxing glove, speed bag, ringside bell, program line-icons; new
  boxing-glove favicon.
- Updated layout JSON-LD to `SportsActivityLocation` with `sameAs` socials and email.
- Tests updated and passing (router unit tests + end-to-end handler tests, including closed-day hour
  formatting).
- Rewrote `README.md` for the gym (routes, structure, design notes, gym facts).
