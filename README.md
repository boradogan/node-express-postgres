# node-express-postgres — Minimal Node + Express + Postgres template

Lightweight template for building small APIs and spikes with Express, Postgres and Drizzle ORM.

## Quick start

Create a new project from this template using degit:

```bash
npx degit boradogan/node-express-postgres my-app
cd my-app
pnpm install
cp .env.example .env
# Edit .env to set your DATABASE_URL and other values
pnpm dev
```

## Prerequisites

- Node.js 18+ (tested with Node 18/20)
- pnpm (recommended; this template declares pnpm in package.json)
- Postgres (local or remote)

## Environment

Copy `.env.example` to `.env` and update the values. The template expects a DATABASE_URL environment variable:

```env
DATABASE_URL=postgres://user:password@localhost:5432/dbname
PORT=3000
NODE_ENV=development
```

See `.env.example` for a ready-to-copy template.

## Scripts

Common scripts provided by this template (use `pnpm <script>`):

- `pnpm dev` — run the app in watch mode (uses `tsx watch src/index.ts`)
- `pnpm build` — build a production bundle with `tsup`
- `pnpm start` — run the built app from `dist/`
- `pnpm typecheck` — run TypeScript type checks (`tsc`)

These scripts are defined in `package.json`.

## Database & migrations

This project uses Postgres and Drizzle ORM. Set `DATABASE_URL` in your `.env` and create the database before running the app:

Example using the `psql` CLI:

```bash
createdb my_database
# or
psql postgres -c "CREATE DATABASE my_database;"
```

Run migrations with drizzle-kit (included as a dev dependency). Consult the Drizzle docs for the exact commands for your workflow; a common pattern is:

```bash
# run drizzle-kit via pnpm (example)
npx drizzle-kit push
```

## Using this template

- Update the package.json `name`, `author` and other metadata after degit.
- Replace or extend the `src/` code to fit your app.
- Keep the template small and focused so it remains useful for quick spikes.


