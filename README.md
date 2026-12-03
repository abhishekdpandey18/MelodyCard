# MelodyCard Studio 

A client-side, dark-mode creative studio for **video editors, Reels/Shorts/TikTok creators, and designers** to craft animated music cards, 3D props, playing cards, push notifications, retro media, and chat streams—with 1-click Chroma Key backdrops and crisp PNG / WebM exports.

---

## Key Features

- **28 Live-Editable Layouts & 44 Curated Templates**
  - **Music Players:** Classic, Horizontal, Square, Mini, Sidebar, Floating, Retro, Modern, Neon, Frosted Glass, Skeuomorphic Vinyl, and Manga Panel.
  - **Retro & Physical Media:** Vintage Cassette Tape, CD Jewel Case, Standalone Compact Disc, Retro Vinyl Turntable (with animated tonearm), and Polaroid Snap.
  - **Interactive 3D Props (Three.js WebGL):** *One Piece* Straw Hat, Studio Headphones, Retro Game Cartridge, Golden Trophy, and custom `.OBJ` mesh upload.
  - **Playing Cards:** Full rank/suit matrix, 6 Ace centerpiece styles, Court cards, and symmetric **Rider Blue**, **Rider Red**, and **Custom Mandala** backs.
  - **Social, UI & Creator Cards:** 3D Push Notifications (24 app presets + chime), Chat Card Studio (WhatsApp / iMessage / Discord / Slack / Twitch skins + auto-playback), Editorial Quote, Lyric Poster, Podcast Clip, Drop Countdown, Social Post (X), VIP Concert Ticket, and Green Screen Text Card.
- **1-Click Subject Backdrops:** Uniform Dark (`#0a0a0f`), Chroma Green (`#00ff00`), Chroma Blue (`#0000ff`), and Transparent Checkerboard—affecting only the subject stage while keeping studio controls dark.
- **Audio, FX & Color Grading:** Local MP3/WAV upload with live 60fps FFT visualizer reactivity, cover-art color eyedropper, synced `.LRC` lyrics, vinyl crackle synth, 1-click LUTs, VHS scanlines, film grain, chromatic aberration, `@handle` watermarks, QR stamps, and interactive poll overlays.
- **3D Camera & Mouse Control:** Direct 3D drag-to-orbit, scroll-to-zoom, specular sheen, 30 camera angle presets, Reels/TikTok safe zones, rule-of-thirds grid, and a 1-click **Mouse On / Off** lock.
- **Zero-Backend Exports & Workspaces:** `1x`–`4x` PNG export (with tight card crop or chroma backdrop), animated `.webm` video export (with optional alpha transparency), HTML snapshot export, URL hash sharing, and 3 independent `localStorage` workspaces (`S1` / `S2` / `S3`).

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Space` | Play / Pause animations & audio |
| `V` | Toggle **Edit Mode** / **View Mode** |
| `G` | Toggle Chroma Green (`#00ff00`) backdrop |
| `Z` | Toggle Reels / TikTok Safe Zones |
| `Ctrl + Z` / `Ctrl + Y` | Undo / Redo (30-step history) |
| `Ctrl + S` | Export PNG |
| `?` | Open Shortcuts modal |

---

## Deployment (GitHub Pages)

This project is 100% frontend (HTML/CSS/JS) and requires no backend or build step.

1. Push `index.html`, `manifest.webmanifest`, `sw.js`, and `.github/workflows/deploy.yml` to your `main` branch.
2. In your GitHub repository, open **Settings → Pages → Source** and select **GitHub Actions**.
3. Wait for the **Deploy MelodyCard Studio to GitHub Pages** workflow to finish, then open your live URL.

### Run Locally

```bash
npx serve .
