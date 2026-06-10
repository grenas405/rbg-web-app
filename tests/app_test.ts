import { assert, assertEquals } from "@std/assert";
import { handler } from "../main.ts";
import { business, formatHours, hoursToday } from "../src/data/business.ts";
import { isProgramId, programs } from "../src/data/programs.ts";

Deno.test("GET / renders the landing page", async () => {
  const res = await handler(new Request("http://localhost/"));
  assertEquals(res.status, 200);
  const html = await res.text();
  assert(html.includes("RIVAL"));
  assert(html.includes("BOXING GYM"));
  assert(html.includes(business.address.street));
  assert(html.includes(business.phone));
});

Deno.test("GET /api/programs returns all programs", async () => {
  const res = await handler(new Request("http://localhost/api/programs"));
  assertEquals(res.status, 200);
  const body = await res.json();
  assertEquals(body.programs.length, programs.length);
});

Deno.test("GET /api/programs?id=competition filters", async () => {
  const res = await handler(new Request("http://localhost/api/programs?id=competition"));
  const body = await res.json();
  assertEquals(body.program.id, "competition");
});

Deno.test("GET /api/programs?id=bogus is a 400", async () => {
  const res = await handler(new Request("http://localhost/api/programs?id=bogus"));
  assertEquals(res.status, 400);
  await res.body?.cancel();
});

Deno.test("GET /api/business includes today's hours", async () => {
  const res = await handler(new Request("http://localhost/api/business"));
  const body = await res.json();
  assertEquals(body.name, business.name);
  assertEquals(body.today.day, hoursToday().day);
});

Deno.test("unknown routes get the 404 page", async () => {
  const res = await handler(new Request("http://localhost/nope"));
  assertEquals(res.status, 404);
  await res.body?.cancel();
});

Deno.test("hours format correctly, including the closed day", () => {
  for (const h of business.hours) {
    if (h.closed) {
      assertEquals(formatHours(h), "Closed");
    } else {
      assert(h.open.length > 0 && h.close.length > 0);
      assert(formatHours(h).includes("–"));
    }
  }
  assert(isProgramId("classes"));
  assert(!isProgramId("rockets"));
});
