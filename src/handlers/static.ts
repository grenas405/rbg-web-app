/**
 * static.ts — one job: serve files from the static directory.
 * Delegates to JSR @std/http's serveDir.
 */

import { serveDir } from "@std/http/file-server";
import type { Handler } from "../router.ts";

export function staticFiles(staticDir: string): Handler {
  return (req) =>
    serveDir(req, {
      fsRoot: staticDir,
      urlRoot: "static",
      quiet: true,
    });
}
