# micael.tech

Interactive 3D personal portfolio & digital playground of **Micael Inácio** (`@micaelmi`) — Full-Stack Software Engineer, SaaS Founder, Competitive Programmer, and IoT Tinkerer.

Built with **Vite + React 19 + TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, and **React Three Fiber / Three.js**.

## Local Development

> Note: Vite runs on port `5173` (and preview on `4173`) so port `3000` stays free.

```bash
pnpm install
pnpm dev
```

## Customization

All copy, links, projects, skill domains, timeline milestones, and personality cards live in one centralized file:

- `src/data/portfolio.ts`

Profile photo path:

- `public/images/micael-2026.jpeg`

## Verification

```bash
pnpm typecheck
pnpm build
```

## VPS Deployment (Docker + Nginx Alpine)

```bash
docker compose up -d --build
```

By default, the container exposes port `80` mapped to `${PORT:-8080}` on the host, ready to sit behind Caddy, Traefik, or a host Nginx reverse proxy.
