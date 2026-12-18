import index from "./index.html";

export const routes = {
  "/": index,
  "/health": () =>
    new Response("ok", {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store",
      },
    }),
};

function resolvePort(explicit?: number): number {
  if (explicit !== undefined) return explicit;

  const fromEnv = process.env.PORT;
  if (!fromEnv) return 3000;

  const port = Number(fromEnv);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid PORT: "${fromEnv}"`);
  }
  return port;
}

export function createServer(options: { port?: number } = {}) {
  return Bun.serve({
    port: resolvePort(options.port),
    routes,
    // HMR + browser console forwarding in dev; disabled when NODE_ENV=production.
    development: process.env.NODE_ENV !== "production",
  });
}

if (import.meta.main) {
  const server = createServer();
  console.log(`Listening on ${server.url}`);

  for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.on(signal, () => {
      console.log(`Received ${signal}, shutting down`);
      void server.stop();
    });
  }
}
