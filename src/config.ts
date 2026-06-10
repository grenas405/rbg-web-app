/**
 * config.ts — one job: resolve runtime configuration from the environment.
 */

export interface Config {
  readonly hostname: string;
  readonly port: number;
  readonly staticDir: string;
}

export function loadConfig(env: (key: string) => string | undefined = Deno.env.get): Config {
  return {
    hostname: env("HOST") ?? "0.0.0.0",
    port: Number(env("PORT") ?? 8000),
    staticDir: env("STATIC_DIR") ?? "static",
  };
}
