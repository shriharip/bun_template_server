# bun_template_server

Minimal [Bun](https://bun.com) web server template: server-rendered HTML with a
client-side TypeScript entry point, a health endpoint, graceful shutdown, tests,
linting/formatting, and a hardened Docker + Traefik deployment.

## Requirements

- [Bun](https://bun.com) >= 1.3.8
- Docker + Docker Compose (for the container setup)

## Getting started

```bash
bun install
bun run dev        # http://localhost:3000 with hot reload
```

Other scripts:

| Script              | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `bun run dev`       | Run `server.ts` with `--hot` (HMR + browser console forwarding) |
| `bun run start`     | Run the server in production mode                               |
| `bun test`          | Run the test suite                                              |
| `bun run typecheck` | `tsc --noEmit`                                                  |
| `bun run lint`      | Biome lint + format check                                       |
| `bun run format`    | Biome lint + format check, applying safe fixes                  |

## Layout

| File                 | Role                                                                  |
| -------------------- | --------------------------------------------------------------------- |
| `server.ts`          | `Bun.serve()` routes: `/` (bundled HTML) and `/health` (`ok`)         |
| `index.html`         | Page shell; Bun bundles and serves it                                 |
| `app.ts`             | Browser entry — renders "Hello!" as ASCII art with `figlet`           |
| `server.test.ts`     | Tests for the health, HTML, and 404 routes                            |
| `Dockerfile`         | Production image: runtime deps only, non-root `bun` user, healthcheck |
| `docker-compose.yml` | Traefik labels for TLS + host routing on the external `proxy` network |

## Environment variables

Copy `.env.example` to `.env` and adjust as needed. Bun loads `.env` automatically;
Docker Compose also reads it for variable substitution in `docker-compose.yml`.

| Variable        | Default           | Used by                                                                |
| --------------- | ----------------- | ---------------------------------------------------------------------- |
| `PORT`          | `3000`            | `server.ts` (listen port)                                              |
| `NODE_ENV`      | unset             | `server.ts` — anything other than `production` enables dev HMR/console |
| `APP_HOST`      | `example.com`     | Compose — primary hostname routed by Traefik                           |
| `WWW_HOST`      | `www.example.com` | Compose — secondary (`www.`) hostname                                  |
| `CERT_RESOLVER` | `letsencrypt`     | Compose — Traefik certificate resolver name                            |

## Endpoints

- `GET /` — HTML page rendering the figlet output
- `GET /health` — `200 ok` (`text/plain`), used by the Docker `HEALTHCHECK`

## Docker / Traefik

```bash
docker build -t bun-template-server .
docker compose up -d
```

Notes:

- The image installs runtime dependencies only and runs as the non-root `bun` user.
- It exposes port `3000` only inside the container network (`expose`, no host
  `ports`) — Traefik reaches it over the shared external `proxy` network and
  terminates TLS. Uncomment the `ports` line in `docker-compose.yml` for direct
  local access on `127.0.0.1`.
- Create the shared network once if it doesn't exist: `docker network create proxy`.
- Replace the `example.com` / `www.example.com` placeholders via `APP_HOST` /
  `WWW_HOST` (or edit the defaults), and make sure the `CERT_RESOLVER` name
  matches the resolver configured in your Traefik static config.
- The healthcheck is defined in the `Dockerfile`, so `docker run` and Compose both
  get it.

## License

[MIT](./LICENSE)
