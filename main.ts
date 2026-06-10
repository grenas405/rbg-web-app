/**
 * main.ts — one job: wire config, routes and the server together.
 */

import { loadConfig } from "./src/config.ts";
import { createRouter, get } from "./src/router.ts";
import { health, listPrograms, showBusiness } from "./src/handlers/api.ts";
import { home, notFound } from "./src/handlers/pages.ts";
import { staticFiles } from "./src/handlers/static.ts";

const config = loadConfig();

export const handler = createRouter(
  [
    get("/", home),
    get("/static/*", staticFiles(config.staticDir)),
    get("/api/programs", listPrograms),
    get("/api/business", showBusiness),
    get("/healthz", health),
  ],
  notFound,
);

if (import.meta.main) {
  Deno.serve({ hostname: config.hostname, port: config.port }, handler);
}
