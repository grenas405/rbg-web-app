/**
 * home.ts — one job: compose the landing page from small section functions.
 */

import { business, formatHours, hoursToday } from "../../data/business.ts";
import { programs } from "../../data/programs.ts";
import { bell, glove, heading, marquee, programIcon, ringRopes, speedBag } from "../components.ts";
import { layout, type Page } from "../layout.ts";

const fightWords = [
  "Jab",
  "Cross",
  "Hook",
  "Uppercut",
  "Slip",
  "Roll",
  "Pivot",
  "Footwork",
  "Heart",
  "Discipline",
  "Respect",
  "Ring IQ",
];

function nav(): string {
  return `
  <nav class="nav">
    <a class="nav__logo" href="#top">${glove("nav__glove")}<span>RIVAL <em>OKC</em></span></a>
    <div class="nav__links">
      <a href="#programs">Programs</a>
      <a href="#work">The Work</a>
      <a href="#gym">The Gym</a>
      <a href="#visit">Visit</a>
    </div>
    <a class="nav__cta" href="${business.phoneHref}">${business.phone}</a>
  </nav>`;
}

function hero(): string {
  const today = hoursToday();
  const open = today.closed
    ? "Closed today — catch us Monday at 5:30 PM"
    : `Open today ${today.open} – ${today.close}`;
  return `
  <section class="hero" id="top">
    <div class="hero__corner hero__corner--tl" aria-hidden="true"></div>
    <div class="hero__corner hero__corner--br" aria-hidden="true"></div>
    ${glove("hero__glove hero__glove--right")}
    <p class="hero__kicker">South Oklahoma City &middot; Est. fight gym &middot; All levels</p>
    <h1 class="hero__title">
      <span class="hero__line hero__line--top">RIVAL</span>
      <span class="hero__line hero__line--mid">BOXING GYM</span>
      <span class="hero__line hero__line--bottom">OKLAHOMA CITY</span>
    </h1>
    <p class="hero__sub">
      Wrap up. Glove up. From your first jab to your first fight — real coaching,
      real rounds, and a gym that treats you like family.
    </p>
    <div class="hero__actions">
      <a class="btn btn--red" href="#programs">Start Training</a>
      <a class="btn btn--outline" href="#visit">Find the Gym</a>
    </div>
    <p class="hero__open">🔔 ${open}</p>
  </section>`;
}

function programsSection(): string {
  const cards = programs
    .map((p, i) => {
      const items = p.details.map((d) => `<li>${d}</li>`).join("");
      return `
      <article class="program reveal" style="--i:${i}">
        <span class="program__number">0${i + 1}</span>
        ${programIcon(p.icon)}
        <h3>${p.title}</h3>
        <p>${p.blurb}</p>
        <ul class="program__items">${items}</ul>
      </article>`;
    })
    .join("");
  return `
  <section class="section" id="programs">
    ${heading("Pick your corner", "Four Ways Into the Ring")}
    <div class="program-grid">${cards}</div>
  </section>`;
}

function work(): string {
  return `
  <section class="section section--red" id="work">
    <div class="work-split">
      <div class="work-split__art reveal">
        ${speedBag()}
        <button class="bag-hint" id="bag-btn" type="button">Tap the bag — find your rhythm</button>
      </div>
      <div class="work-split__copy reveal">
        <p class="eyebrow eyebrow--light">The work</p>
        <h2>Rounds Are<br/>Earned, Not<br/>Given</h2>
        <p>
          Every session runs like a fight camp: warm up, shadowbox, bag work, mitts,
          conditioning. Three minutes on, one minute off — the bell keeps the time
          and the coaches keep you honest.
        </p>
        <a class="btn btn--gold" href="${business.phoneHref}">Book Your First Session</a>
      </div>
    </div>
  </section>`;
}

function gym(): string {
  return `
  <section class="section section--ink" id="gym">
    <div class="creed reveal">
      ${bell("creed__bell")}
      <p class="eyebrow eyebrow--gold">Locally owned &amp; cornered</p>
      <h2>A South OKC Fight Family</h2>
      <p>
        <strong>Rival Boxing Gym</strong> sits on SW 25th Street, where the sweet science
        gets passed down the old way — one round, one rep, one fighter at a time.
        Kids, first-timers, amateurs chasing a bout: everybody wraps up under the
        same roof and everybody gets a corner.
      </p>
      <ul class="creed__rules">
        <li><b>01</b> Leave your ego at the door</li>
        <li><b>02</b> Respect the ring, respect each other</li>
        <li><b>03</b> Show up — the rest follows</li>
      </ul>
    </div>
  </section>`;
}

function visit(): string {
  const rows = business.hours
    .map((h) => `<tr><td>${h.day}</td><td>${formatHours(h)}</td></tr>`)
    .join("");
  return `
  <section class="section section--gold" id="visit">
    ${heading("Step through the ropes", "Find the Gym")}
    <div class="visit-grid">
      <div class="visit-card reveal" style="--i:0">
        <h3>📍 The Address</h3>
        <p class="visit-card__big">${business.address.street}<br/>
        ${business.address.city}, ${business.address.state} ${business.address.zip}</p>
        <a class="btn btn--ink" href="${business.mapsUrl}" target="_blank" rel="noopener">Get Directions</a>
      </div>
      <div class="visit-card reveal" style="--i:1">
        <h3>🕘 Gym Hours</h3>
        <table class="hours"><tbody>${rows}</tbody></table>
      </div>
      <div class="visit-card reveal" style="--i:2">
        <h3>📞 Talk to a Coach</h3>
        <p class="visit-card__big">${business.phone}</p>
        <p>Ask about classes, private training and the competition team.</p>
        <a class="btn btn--ink" href="${business.phoneHref}">Call Now</a>
      </div>
    </div>
  </section>`;
}

function footer(): string {
  const year = new Date().getFullYear();
  return `
  <footer class="footer">
    ${ringRopes(true)}
    <p class="footer__name">RIVAL BOXING GYM 🥊</p>
    <p>${business.address.street} · ${business.address.city}, ${business.address.state} ${business.address.zip} · ${business.phone}</p>
    <p class="footer__social">
      <a href="${business.facebookUrl}" target="_blank" rel="noopener">Facebook</a> ·
      <a href="${business.instagramUrl}" target="_blank" rel="noopener">Instagram</a> ·
      <a href="mailto:${business.email}">${business.email}</a>
    </p>
    <p class="footer__small">© ${year} ${business.name}. Forged in south Oklahoma City.</p>
  </footer>`;
}

export function homePage(): Page {
  return {
    title: `${business.name} — Boxing Classes & Training in Oklahoma City`,
    description: `${business.tagline}. Boxing classes, competition team, boxing fitness and ` +
      `private training at ${business.address.street}, OKC. ${business.phone}.`,
    body: `
    ${ringRopes()}
    ${nav()}
    <main>
      ${hero()}
      ${marquee(fightWords)}
      ${programsSection()}
      ${work()}
      ${gym()}
      ${visit()}
    </main>
    ${footer()}
    <div id="spark-layer" aria-hidden="true"></div>`,
  };
}

export function renderHome(): string {
  return layout(homePage());
}
