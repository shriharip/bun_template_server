import index from "./index.html";

const port = Number(process.env.PORT) || 3000;

const server = Bun.serve({
  port,
  routes: {
    "/": index,
    "/health": () => new Response("ok"),
  },
});

console.log(`Listening on ${server.url}`);
