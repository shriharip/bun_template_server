import index from "./index.html";

const server = Bun.serve({
  port: 3000,
  routes: {
    "/": index,
    "/health": () => new Response("ok"),
  },
});

console.log(`Listening on ${server.url}`);
