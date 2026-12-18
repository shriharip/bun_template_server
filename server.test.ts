import { afterAll, describe, expect, test } from "bun:test";
import { createServer } from "./server.ts";

const server = createServer({ port: 0 });

// Bun.serve keeps the event loop alive, so the listener must be closed explicitly.
afterAll(() => {
  server.stop(true);
});

describe("server", () => {
  test("GET /health returns 200 ok", async () => {
    const res = await fetch(new URL("/health", server.url));

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/plain");
    expect(await res.text()).toBe("ok");
  });

  test("GET / serves the bundled HTML page", async () => {
    const res = await fetch(server.url);

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(await res.text()).toContain('id="figlet"');
  });

  test("unknown routes return 404", async () => {
    const res = await fetch(new URL("/does-not-exist", server.url));

    expect(res.status).toBe(404);
  });
});
