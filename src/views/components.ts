/**
 * components.ts — one job: small reusable HTML/SVG building blocks.
 * Every component is a pure function from data to markup.
 */

/** Three sagging ring ropes with turnbuckle ties. `flip` mirrors it for page bottoms. */
export function ringRopes(flip = false): string {
  const rope = (y: number, color: string) => `
    <path d="M0 ${y} Q 360 ${y + 10} 720 ${y}" stroke="${color}" stroke-width="6" fill="none"/>
    <path d="M0 ${y - 2} Q 360 ${y + 8} 720 ${y - 2}" stroke="rgba(255,255,255,.18)"
      stroke-width="1.5" fill="none"/>`;
  const ties = [90, 270, 450, 630]
    .map((x) => `<rect x="${x - 3}" y="8" width="6" height="64" rx="3" fill="var(--gold)"/>`)
    .join("");
  return `
  <div class="ropes${flip ? " ropes--flip" : ""}" aria-hidden="true">
    <svg viewBox="0 0 720 80" preserveAspectRatio="none">
      ${rope(18, "var(--red)")}
      ${rope(42, "var(--chalk)")}
      ${rope(66, "var(--red)")}
      ${ties}
    </svg>
  </div>`;
}

/** A boxing glove, knuckles forward, laces up. */
export function glove(cssClass = "glove"): string {
  return `
  <svg class="${cssClass}" viewBox="-110 -110 220 240" aria-hidden="true">
    <g>
      <path d="M-78 -20 C -82 -70 -40 -98 4 -96 C 56 -94 88 -62 86 -12
               C 85 22 64 46 30 52 L -38 52 C -66 46 -76 18 -78 -20 Z"
        fill="var(--red)"/>
      <path d="M-78 -20 C -82 -70 -40 -98 4 -96 C 30 -95 50 -86 64 -71
               C 30 -88 -30 -84 -52 -52 C -70 -26 -64 18 -48 46
               C -68 38 -76 12 -78 -20 Z" fill="rgba(0,0,0,.25)"/>
      <path d="M-78 -14 C -104 -8 -106 36 -84 48 C -70 56 -52 54 -44 40
               C -60 30 -70 8 -70 -12 Z" fill="var(--red-deep)"/>
      <path d="M-38 52 L 30 52 L 30 96 C 30 104 22 110 14 110 L -22 110
               C -30 110 -38 104 -38 96 Z" fill="var(--red-deep)"/>
      <rect x="-38" y="52" width="68" height="10" fill="var(--gold)"/>
      <g stroke="var(--chalk)" stroke-width="5" stroke-linecap="round">
        <path d="M-12 -10 L 14 8"/><path d="M14 -10 L -12 8"/>
        <path d="M-12 14 L 14 32"/><path d="M14 14 L -12 32"/>
      </g>
      <circle cx="44" cy="-50" r="16" fill="rgba(255,255,255,.22)"/>
    </g>
  </svg>`;
}

/** Speed bag on its platform — the body swings; three taps rings the bell. */
export function speedBag(): string {
  return `
  <svg class="speedbag" viewBox="-160 -40 320 340" aria-hidden="true">
    <rect x="-150" y="-36" width="300" height="34" rx="8" fill="var(--wood)"/>
    <rect x="-150" y="-12" width="300" height="10" rx="5" fill="rgba(0,0,0,.3)"/>
    <circle cx="0" cy="6" r="14" fill="var(--steel)"/>
    <circle cx="0" cy="6" r="6" fill="var(--ink)"/>
    <g class="speedbag__body">
      <path d="M0 14 C -8 14 -12 20 -12 28 C -40 44 -52 86 -52 122
               C -52 178 -28 212 0 212 C 28 212 52 178 52 122
               C 52 86 40 44 12 28 C 12 20 8 14 0 14 Z" fill="var(--red)"/>
      <path d="M-12 28 C -40 44 -52 86 -52 122 C -52 178 -28 212 0 212
               C -12 184 -20 150 -20 110 C -20 76 -16 46 -12 28 Z"
        fill="rgba(0,0,0,.25)"/>
      <ellipse cx="16" cy="90" rx="12" ry="30" fill="rgba(255,255,255,.18)"
        transform="rotate(-12 16 90)"/>
      <path d="M-10 24 L 10 24" stroke="var(--gold)" stroke-width="4"/>
    </g>
  </svg>`;
}

/** The ringside bell, hammer cocked. */
export function bell(cssClass = "bell"): string {
  return `
  <svg class="${cssClass}" viewBox="-70 -70 140 140" aria-hidden="true">
    <circle r="52" fill="var(--gold)"/>
    <circle r="52" fill="none" stroke="var(--ink)" stroke-width="6"/>
    <circle r="34" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="4"/>
    <circle r="8" fill="var(--ink)"/>
    <rect x="40" y="-58" width="14" height="44" rx="7" fill="var(--steel)"
      transform="rotate(38 47 -36)"/>
  </svg>`;
}

const PROGRAM_ICONS: Record<string, string> = {
  glove: `<path d="M10 6 C 6 6 4 9 4 12 L 4 20 C 4 26 8 30 14 30 L 22 30 C 26 30 28 27 28 24
    L 28 14 C 28 9 24 6 19 6 Z M 8 20 C 5 21 4 25 7 27" fill="none"
    stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
  bell: `<circle cx="16" cy="17" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <circle cx="16" cy="17" r="2.2" fill="currentColor"/>
    <path d="M25 7 L 28 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`,
  bag: `<path d="M13 4 L 19 4 M 16 4 L 16 8" stroke="currentColor" stroke-width="2.4"
    stroke-linecap="round"/>
    <rect x="9" y="8" width="14" height="21" rx="6" fill="none" stroke="currentColor"
    stroke-width="2.4"/>`,
  mitt: `<circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <circle cx="16" cy="16" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <circle cx="16" cy="16" r="1.8" fill="currentColor"/>`,
};

/** Small inline line-icon for a program card. */
export function programIcon(name: string): string {
  return `
  <svg class="program__icon" viewBox="0 0 32 32" aria-hidden="true">
    ${PROGRAM_ICONS[name] ?? PROGRAM_ICONS.glove}
  </svg>`;
}

/** Scrolling marquee of fight words. Track is doubled for a seamless CSS loop. */
export function marquee(items: readonly string[], cssClass = ""): string {
  const content = items.map((item) => `<span>${item}</span><i>★</i>`).join("");
  return `
  <div class="marquee ${cssClass}" aria-hidden="true">
    <div class="marquee__track">${content}${content}</div>
  </div>`;
}

/** Section heading with an eyebrow kicker and a giant title. */
export function heading(eyebrow: string, title: string): string {
  return `
  <header class="section-head reveal">
    <p class="eyebrow">${eyebrow}</p>
    <h2>${title}</h2>
  </header>`;
}
