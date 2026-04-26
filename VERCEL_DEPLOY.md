# Deploying to Vercel

This project is pre-configured to deploy cleanly on Vercel.

## One-click setup

1. Push this repo to GitHub / GitLab / Bitbucket.
2. Go to https://vercel.com/new and import the repository.
3. **Leave every field at its default** — the `vercel.json` at the project root tells Vercel exactly what to do:
   - **Framework preset**: Other (auto-detected)
   - **Build command**: `BASE_PATH=/ PORT=3000 pnpm --filter @workspace/cosmic-chronicles build`
   - **Output directory**: `artifacts/cosmic-chronicles/dist/public`
   - **Install command**: `pnpm install --no-frozen-lockfile`
4. Click **Deploy**. That's it.

Vercel will detect pnpm automatically from `pnpm-lock.yaml`.

## Custom domain (e.g. cosmicchronicles.in)

After the first deploy, in your Vercel project: **Settings → Domains → Add** → enter `cosmicchronicles.in` and follow the DNS instructions Vercel provides.

## Local production preview

If you want to test the production build locally before pushing:

```bash
BASE_PATH=/ PORT=3000 pnpm --filter @workspace/cosmic-chronicles build
npx serve artifacts/cosmic-chronicles/dist/public
```
