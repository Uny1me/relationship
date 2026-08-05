# relationship

A small full-stack app for two partners to track the moments that matter — a shared
timeline of memories with a "days together" counter.

## Stack

- **client** — Vite + React + TypeScript single-page app (`client/`, dev port `5173`)
- **server** — Express + TypeScript REST API with JSON-file persistence (`server/`, port `3001`)
- npm workspaces monorepo, no native dependencies

## Getting started

```bash
npm install          # install all workspaces
npm run dev          # run API + client together (concurrently)
```

Then open http://localhost:5173. The Vite dev server proxies `/api/*` to the API on
port `3001`. Data is stored in `server/data/db.json`, which is seeded automatically on
first run and ignored by git.

### Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Run the API and client dev servers together |
| `npm run dev:server` | Run only the API (`tsx watch`) |
| `npm run dev:client` | Run only the Vite client |
| `npm run build` | Type-check + build both workspaces |
| `npm run typecheck` | Type-check both workspaces |
| `npm test` | Run the server unit tests |

## API

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/profile` | Partner names + anniversary |
| `PUT` | `/api/profile` | Update the profile |
| `GET` | `/api/moments` | List moments (sorted by date) |
| `POST` | `/api/moments` | Add a moment (`title`, `date`, `note`) |
| `DELETE` | `/api/moments/:id` | Delete a moment |

## Cloud Agent environment

`.cursor/environment.json` installs dependencies with `npm install` and runs the API and
client as two named terminals (`server`, `client`), exposing ports `3001` and `5173`.
