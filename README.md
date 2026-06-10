# Rival Boxing Gym OKC 🥊

A vintage fight-poster landing site for **Rival Boxing Gym** — south Oklahoma City's fight gym at
330 SW 25th St, Oklahoma City, OK 73109.

Built with **Deno + JSR @std only** — no frameworks, no npm, no build step. (Adapted from the
`deg-web-app` architecture.)

## Run it

```sh
deno task dev    # dev server with watch mode → http://localhost:8000
deno task start  # production mode
deno task test   # run the test suite
deno task check  # type-check + lint + fmt check
```

Configuration via environment: `PORT` (default 8000), `HOST` (default 0.0.0.0), `STATIC_DIR`
(default `static`).

## Routes

| Route               | What it does                                                                        |
| ------------------- | ----------------------------------------------------------------------------------- |
| `GET /`             | The landing page (server-rendered HTML)                                             |
| `GET /api/programs` | Training programs as JSON; `?id=classes\|competition\|fitness\|private` selects one |
| `GET /api/business` | Gym facts: address, phone, hours + today's hours                                    |
| `GET /healthz`      | Health check                                                                        |
| `GET /static/*`     | Static assets via `@std/http` `serveDir`                                            |

## Structure — Unix philosophy

Each module does one thing; pages are composed from small pure functions (data → markup string).

```
main.ts                    wires config + routes + Deno.serve
src/
  config.ts                env → Config
  router.ts                URLPattern-based request matching
  data/
    business.ts            gym facts (address, phone, hours, socials)
    programs.ts            training programs + helpers
  handlers/
    pages.ts               HTML responses
    api.ts                 JSON responses
    static.ts              static file serving (@std/http)
  views/
    layout.ts              HTML document shell (incl. JSON-LD)
    components.ts          ring ropes, glove, speed bag, bell SVG/HTML
    pages/home.ts          landing page composed from section functions
static/
  styles/main.css          the fight poster (CSS-only animations)
  scripts/app.js           scroll reveals + speed-bag rounds (no deps)
  img/favicon.svg          boxing glove favicon
tests/                     router + end-to-end handler tests
```

## Design

Vintage fight-poster: blood red + champion gold + chalk white on warm near-black, Big Shoulders
Display poster caps with Barlow body; ring-rope dividers, a corner-post hero, a punch-combo marquee,
and a speed bag you can actually work — three taps rings the bell and ends the round. Respects
`prefers-reduced-motion`.

## The gym

- **Address:** 330 SW 25th St, Oklahoma City, OK 73109
- **Phone:** (405) 570-2617
- **Email:** rivalboxinggymokc@hotmail.com
- **Facebook:** https://www.facebook.com/RivalBoxingGymOKC/
- **Hours:** Mon 5:30–8 PM · Tue–Thu 5:30–9 PM · Fri 6–8 PM · Sat 11 AM–1 PM · Sun closed

## Stack rules

- JSR `@std` first (`@std/http`, `@std/assert`)
- Deno native APIs (`Deno.serve`, `Deno.env`, `URLPattern`) where `@std` isn't needed
- Zero third-party dependencies
