/**
 * api.ts — one job: serve the programs and gym facts as JSON.
 */

import type { Handler } from "../router.ts";
import { business, hoursToday } from "../data/business.ts";
import { byId, isProgramId, programs } from "../data/programs.ts";

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

/** GET /api/programs?id=classes */
export const listPrograms: Handler = (req) => {
  const id = new URL(req.url).searchParams.get("id");
  if (id === null) return json({ programs });
  if (!isProgramId(id)) {
    return json({ error: `unknown program: ${id}` }, 400);
  }
  return json({ program: byId(id) });
};

/** GET /api/business */
export const showBusiness: Handler = () => json({ ...business, today: hoursToday() });

/** GET /healthz */
export const health: Handler = () => json({ ok: true });
