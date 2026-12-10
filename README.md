# CLOVER Member Portal

A private development starter for the new CLOVER member portal. It uses Next.js (App Router), TypeScript, Tailwind CSS and ESLint.

**Rules:** use fictional data only. Do not connect to the live PK system or database. Do not deploy publicly. Never commit `.env.local`, keys, tokens or database dumps.

## Requirements

- Node.js 24 LTS (see `.nvmrc`). Check with `node -v`.
- npm (comes with Node). Check with `npm -v`.
- Git. Check with `git --version`.

## First-time setup

```bash
git clone REPO_URL
cd clover-member-portal
npm ci
git switch -c feature/YOUR-TASK
npm run dev
```

Open http://localhost:3000. Press `Ctrl+C` in the terminal to stop the server.

When the backend is ready, copy `.env.example` to `.env.local` and fill in values for your **local** Supabase only. Ivan will share these.

## Before you open a pull request

```bash
npm run lint
npm run build
git status
git diff
git add PATH/TO/YOUR/FILE
git diff --cached
git commit -m "Describe your completed work"
git push -u origin feature/YOUR-TASK
```

On GitHub, open a pull request from your branch into `main`. Include your test results and request a review from Brixx and Ivan. Do not merge your own pull request, force-push, or edit files owned by someone else without agreeing it first.

## File ownership

| Area | Files | Owner |
|---|---|---|
| Infrastructure, config, integration | `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `src/app/layout.tsx`, `src/app/globals.css`, `README.md` | Brixx |
| Backend, database, authentication | `src/lib/auth/`, `supabase/` (to be added), `.env.example` | Ivan |
| Homepage and About | `src/app/page.tsx`, `src/app/about/` | Kisshe |
| Navigation, login, registration | `src/components/layout/SiteHeader.tsx`, `src/app/login/`, `src/app/register/` | Ranier-Jay |
| Dashboard, profile, consent, privacy, admin | `src/app/dashboard/`, `src/app/profile/`, `src/app/admin/` | Rei Ann |

To change a file someone else owns, or to add a dependency, ask that owner (or Brixx, for dependencies) first.

Login and registration are mock screens. Real registration stays disabled until management approves it.
