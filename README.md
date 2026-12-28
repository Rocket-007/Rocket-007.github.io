# Rocket-007 Portfolio (React + Vite)

A React rebuild of the existing portfolio, retaining the supplied image assets and project list while adding responsive layouts and an immersive project viewer.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages

The Vite base path is configured as `/portfolioTest/` in `vite.config.js`, matching `https://rocket-007.github.io/portfolioTest/`.

The included workflow builds and deploys the `dist` folder to GitHub Pages whenever changes are pushed to `main`.

## Add a project

Edit `src/data/projects.js`. Add an object to the `projects` array and place its media under `public/images/`. Use paths beginning with `/images/` for the `cover` and gallery assets. The project grid and modal are generated automatically.

## Before publishing

Review the profile text, dates, project descriptions, and social links. A few older projects in the original site did not include a dedicated screenshot, so their existing shared thumbnail is retained until a better image is supplied.
