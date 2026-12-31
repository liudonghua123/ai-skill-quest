# SkillForge 2026 · AI Skill Quest

> An interactive, game-shaped science explainer for how AI skills actually work — built for the last day of 2026.
>
> [简体中文](./README.zh_CN.md)

Stop asking "what can AI do?" and **install the skills yourself**. You are given eight realistic failure scenarios and twelve skill cards. Assemble the right combination, tune inference temperature, run a simulated inference, and learn *why* an answer succeeds or falls apart.

No API key, no backend, no model calls: every output is a carefully authored simulation backed by real AI engineering concepts.

## Features

- **8 escalating missions** — from a fabricated reimbursement clause to a full-stack 2026 year-end briefing, covering RAG, tool calling, multimodal perception, structured output, chain-of-thought, memory, context engineering, guardrails, agent planning and human-in-the-loop.
- **12 installable skill cards** — each with a plain-language mechanism, when to use it, common traps and keywords; documented in the browseable **Skill Codex**.
- **Assembly puzzle mechanics** — limited slots, skill conflicts (e.g. static RAG is *forbidden* for live flight booking), a temperature slider from `0.0` to `1.0`, per-diagnosis failure feedback and 1–3 star scoring.
- **Failure Museum** — each bad assembly archives one of 8 classic failure specimens (confident fabrication, format drift, prompt injection, runaway autonomy, modality gap, lost in the middle, stale memory, temperature burn) with trigger, explanation and fix.
- **Free Sandbox** — no answer key: combine any skills and temperature on open scenarios and read a generated assembly analysis.
- **Certificate & local progress** — clear all 8 missions to unlock a rank (S/A/B/C), export a PNG certificate and copy your score. Stars, specimens and preferences persist in `localStorage`.
- **Year-end countdown** — live countdown to 2027 on the landing hero.
- **Configurable UI** — zh/en i18n, `system` / `light` / `dark` theme, four accent colors, top or side navbar, responsive down to mobile, animated SVG backdrop and zero emoji.

## Interface preview

![SkillForge 2026 interface preview](./docs/preview.svg)

*Vector UI preview. Run `npm run dev` for the live interactive version.*

## Architecture

Pure client-side static site — Vite + React 19, hand-authored CSS with CSS custom properties, inline animated SVG. No backend, no external runtime dependencies, no tracking.

```text
.
├── index.html                 # entry HTML & font links
├── public/favicon.svg         # animated-geometry favicon
├── docs/preview.svg           # vector UI preview for this README
├── src/
│   ├── main.jsx               # React root
│   ├── App.jsx                # state, persistence, theme/i18n, navigation
│   ├── i18n.js                # UI strings (zh / en) + pick() helper
│   ├── styles.css             # themes, accents, responsive layout, animations
│   ├── data/content.js        # 12 skills, 8 missions, 8 specimens, evaluator
│   └── components/
│       ├── Backdrop.jsx       # drifting light orbs, grid, circuit SVG
│       ├── BrainCore.jsx      # radial skill bus reacting to installed cards
│       ├── Icons.jsx          # hand-built SVG icon set (no emoji)
│       ├── Countdown.jsx      # live countdown to 2027
│       ├── PlayView.jsx       # mission map, workbench, sandbox, typewriter output
│       ├── Codex.jsx          # skill card browser
│       ├── Museum.jsx         # failure specimen archive
│       ├── Certificate.jsx    # rank + Canvas PNG export
│       └── Settings.jsx       # language, theme, accent, navbar, reset
└── .github/workflows/deploy.yml  # GitHub Actions -> gh-pages
```

The game is data-driven: `src/data/content.js` holds every bilingual skill, mission, specimen and the deterministic `evaluate(level, installed, temperature, lang)` function. Adding a mission means adding one object with `required`, optional `forbidden`, `temp` range and bilingual narrative fields.

## Getting started

```bash
npm install
npm run dev          # local dev server
npm run build        # production bundle in dist/
npm run preview      # preview the production bundle
```

Node.js 20+ is recommended.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` (and via `workflow_dispatch`):

1. Checkout + `actions/setup-node` (Node 22, npm cache)
2. `npm ci && npm run build`
3. `peaceiris/actions-gh-pages@v4.1.0` publishes `./dist` to the `gh-pages` branch

Configure **Settings → Pages → Build and deployment → Source: Deploy from a branch → `gh-pages` / root** once for a new repository.

## Contributing

Issues and pull requests are welcome. Good starting points:

- Add a new mission or a new failure specimen to `src/data/content.js` (keep both `zh` and `en` strings in sync).
- Improve accessibility, keyboard navigation or mobile layout.
- Fix inaccurate explanations — please cite a source in the PR.

Before opening a PR, run `npm run build` and make sure it succeeds.

## License

[MIT](./LICENSE) © 2026 liudonghua123
