import { assertEquals } from "@std/assert";
import { createRouter, get } from "../src/router.ts";

Deno.test("router matches method and path", async () => {
  const router = createRouter(
    [get("/hello", () => new Response("hi"))],
    () => new Response("nope", { status: 404 }),
  );
  const res = await router(new Request("http://localhost/hello"));
  assertEquals(res.status, 200);
  assertEquals(await res.text(), "hi");
});

Deno.test("router falls back on unknown path", async () => {
  const router = createRouter([], () => new Response("nope", { status: 404 }));
  const res = await router(new Request("http://localhost/missing"));
  assertEquals(res.status, 404);
});

Deno.test("router ignores non-matching methods", async () => {
  const router = createRouter(
    [get("/only-get", () => new Response("ok"))],
    () => new Response("nope", { status: 404 }),
  );
  const res = await router(new Request("http://localhost/only-get", { method: "POST" }));
  assertEquals(res.status, 404);
});

Deno.test("router exposes path params", async () => {
  const router = createRouter(
    [get("/programs/:id", (_req, params) => new Response(params.id ?? ""))],
    () => new Response("nope", { status: 404 }),
  );
  const res = await router(new Request("http://localhost/programs/classes"));
  assertEquals(await res.text(), "classes");
});
