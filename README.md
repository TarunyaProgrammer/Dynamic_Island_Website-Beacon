<div align="center">

  <img src="./public/logo.png" alt="Beacon Logo" width="108" style="border-radius: 24px; box-shadow: 0 12px 36px rgba(255, 122, 0, 0.35);" />

  # Beacon — Free Notch Focus App & Goal Tracker for macOS

  **Your MacBook notch is dead space. Beacon makes it the most useful pixel on your screen.**

  [![macOS 12+](https://img.shields.io/badge/macOS-12%2B-000?logo=apple&logoColor=white)](https://apple.com)
  [![SQLite](https://img.shields.io/badge/Data-SQLite%20Local--First-003B57?logo=sqlite)](https://sqlite.org)
  [![Open Source](https://img.shields.io/badge/App-Free%20%26%20Open%20Source-10B981)](https://github.com/TarunyaProgrammer/Dynamic_Island)
  [![Custom Builds](https://img.shields.io/badge/Custom%20Builds-From%20%2410-ff7a00)](mailto:tarunya.programmer@gmail.com?subject=Personalize%20Beacon)

  [**Live Website →**](https://beacon.tarunya.me)&nbsp;&nbsp;•&nbsp;&nbsp;[**App Repo →**](https://github.com/TarunyaProgrammer/Dynamic_Island)&nbsp;&nbsp;•&nbsp;&nbsp;[**X (@tarunyakesh) →**](https://x.com/tarunyakesh)

</div>

---

## Why This Exists

Every productivity app on Mac runs inside a bloated cloud wrapper, phones home to external servers, and locks simple habit tracking behind recurring subscriptions.

Beacon is the opposite:

| | SaaS Habit Trackers | Beacon |
|---|---|---|
| **Runtime** | Cloud-first web app | macOS companion around the notch |
| **CPU idle** | High background wakeups | 0.1% target |
| **Data storage** | Third-party servers | Your Mac (SQLite local-first) |
| **Availability** | Subscription gated | Free & open source on GitHub |
| **Customization** | Fixed feature set | Optional custom builds from $10 |

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│  macOS Display                                       │
│  ┌──────────────────────────────────────────────────┐│
│  │  ████████ Camera Notch ████████                 ││
│  │  │ Dynamic Island HUD          │                ││
│  │  │ Streak · Timer · Momentum   │                ││
│  └──────────────────────────────────────────────────┘│
│                                                       │
│  [Menu Bar Hub]  [Command Engine ⌘⇧B]                │
│  [Workspace]     [Spirit AI Companion]               │
└─────────────────────────────────────────────────────┘
```

### 5 Synchronized Surfaces

1. **Notch HUD** — Snaps to the camera bezel so streaks, timers, and momentum stay glanceable.
2. **Menu Bar** — Check progress in one click without opening the full workspace.
3. **Command Engine** — `⌘⇧B` lets you add progress or start a focus sprint from the keyboard.
4. **Workspace** — Review milestones, trajectory, and long-term progress.
5. **Spirit** — Optional AI companion for pacing and milestone planning when called on.

### 6 Progress Models

| Model | Example |
|---|---|
| **Habit** | Gym four times a week |
| **Count** | 1,250 LeetCode problems |
| **Deadline** | Ship before October 30 |
| **Milestone** | Build, beta, launch |
| **Duration** | 100 hours of deep work |
| **Avoidance** | 30 days without social media |

---

## Performance Targets

| Metric | Target |
|---|---|
| Idle CPU | 0.1% |
| Memory target | ~45 MB |
| Local storage | SQLite (on-device by default) |
| Global shortcut | `⌘⇧B` |
| Website JS bundle | ~67 kB gzipped |

---

## Tech Stack (Marketing Website)

This repository contains the **marketing website** deployed at [beacon.tarunya.me](https://beacon.tarunya.me).

| Layer | Technology |
|---|---|
| Framework | Vite 6.2 + React 19 |
| Language | TypeScript |
| Styling | Vanilla CSS (`tokens.css`, `global.css`, `waitlist.css`, `company.css`, `welcome.css`) |
| Typography | Plus Jakarta Sans + Manrope |
| Analytics | `@vercel/analytics` |
| Testing | Vitest + Testing Library |
| Hosting | Vercel (`vercel.json` SPA rewrites) |

### Local Development

```bash
npm install
npm run dev        # → http://localhost:3000
npm test           # Run Vitest unit & asset/SEO integrity tests
npm run build      # TypeScript check + Vite production bundle
npm run preview    # Preview production build
```

### Website Routes

- `/` — Main product overview & GitHub download landing page
- `/about` — Story, commitments, and founder overview
- `/principles` — Local-first, attention, and open-source principles
- `/contact` — Direct contact options & Spirit visual
- `/welcome` — Post-download quick-start guide (`noindex, follow`)

---

## Deployment

### Vercel

```bash
# Push to main — Vercel builds with Vite (`npm run build` -> `dist`)
# SPA routes (/about, /principles, /contact, /welcome) are rewritten via vercel.json
```

---

<div align="center">

**Built by [Tarunya Kesharwani](https://x.com/tarunyakesh)**

[Website](https://beacon.tarunya.me) · [X](https://x.com/tarunyakesh) · [GitHub](https://github.com/TarunyaProgrammer) · [LinkedIn](https://www.linkedin.com/in/tarunyakesharwani/)

</div>
