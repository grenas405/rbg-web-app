/**
 * pages.ts — one job: serve rendered HTML pages.
 */

import type { Handler } from "../router.ts";
import { renderHome } from "../views/pages/home.ts";

function html(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

/** GET / */
export const home: Handler = () => html(renderHome());

/** Anything unmatched. */
export const notFound: Handler = () =>
  html(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>404 — Rival Boxing Gym OKC</title>
     <style>body{font-family:Georgia,serif;background:#12100E;color:#F2EDE4;display:grid;place-items:center;min-height:100vh;text-align:center}h1{font-size:4rem;margin:0}a{color:#E8B23A}</style>
     </head><body><div><h1>🥊 404</h1><p>That one slipped past us — <a href="/">back to the gym</a>.</p></div></body></html>`,
    404,
  );
