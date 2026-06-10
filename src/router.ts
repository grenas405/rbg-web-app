/**
 * router.ts — one job: match a Request to a handler.
 * Built on the web-native URLPattern; no framework, just functions.
 */

export type Handler = (
  req: Request,
  params: Record<string, string | undefined>,
) => Response | Promise<Response>;

export interface Route {
  readonly method: string;
  readonly pattern: URLPattern;
  readonly handler: Handler;
}

/** Build a route from a method, a pathname pattern and a handler. */
export function route(method: string, pathname: string, handler: Handler): Route {
  return { method: method.toUpperCase(), pattern: new URLPattern({ pathname }), handler };
}

export const get = (pathname: string, handler: Handler): Route => route("GET", pathname, handler);

/** Compose routes into a single fetch-style handler. */
export function createRouter(
  routes: readonly Route[],
  fallback: Handler,
): (req: Request) => Response | Promise<Response> {
  return (req) => {
    for (const r of routes) {
      if (r.method !== req.method) continue;
      const match = r.pattern.exec(req.url);
      if (match) return r.handler(req, match.pathname.groups);
    }
    return fallback(req, {});
  };
}
