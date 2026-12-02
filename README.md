# Portfolio

Personal portfolio site: Next.js (static export) + Tailwind, deployed to GitHub Pages.

## Edit content
Everything is in [`data/site.js`](data/site.js). Search for `TODO` to find what still needs filling in.

## Add images and videos
1. Put the file in `public/assets/` (e.g. `public/assets/voxreel-v1-chat.mp4`).
2. Set the matching `media`, `cover` or `photo` field in `data/site.js` to `/assets/<file>`.
Empty fields show a placeholder box.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Deploy
Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to
`https://rajesh1215.github.io/portfolio/`.
One-time setup: repo Settings → Pages → Source: **GitHub Actions**.
On a free GitHub plan, Pages needs the repo to be public.
