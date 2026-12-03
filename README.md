# MelodyCard Studio (Neon 4)

All-in-one dark-mode creative studio for video editors, Reels/Shorts/TikTok creators, and designers—featuring 21 live-editable layouts, Three.js 3D Straw Hat, 3D Push Notifications, Playing Cards (with Rider Blue & Rider Red symmetric backs), Chat Card Studio, 100+ studio FX/color-grading tools, 1-click Chroma Key backdrops (`#00ff00`, `#0000ff`, Transparent), crisp PNG export, and WebM video export.

## Quick Start (Local)

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## One-Click GitHub Pages Deployment

1. Push this repository to GitHub on the `main` branch.
2. Go to **Settings -> Pages -> Source** and select **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will automatically build and deploy `dist/` to GitHub Pages.

> Tip: `public/studio.html` also works as a zero-build standalone HTML bundle.
