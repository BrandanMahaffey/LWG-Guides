# Little War Game Guides

Build orders, scouting responses, and interactive decision trees for new and intermediate [Little War Game](https://www.littlewargame.com/) players.

**[Browse the guides →](https://brandanmahaffey.github.io/LWG-Guides/)**

I put these resources together so I can point players to an explanation when coaching, rather than starting from scratch with the same questions. The written guides cover openings and transitions; the graphics help players work through scouting information and decide what to do next.

## What's here

- **[Opening guides](content/Guides/)** — Rax, 2 Den, Beast, and 1-1-1 build orders, with build tables and scouting reactions.
- **[Opening Response Guide](https://brandanmahaffey.github.io/LWG-Guides/static/Graphics/Opening_Response_Guide.html)** — a visual reference for recognizing and responding to early pressure.
- **[Decision Making Skeleton](https://brandanmahaffey.github.io/LWG-Guides/static/Graphics/decision_making_skeleton.html)** — a visual framework for thinking about build-order transitions.

The graphics open in a fullscreen viewer with pan, zoom, and fit-to-screen controls. They're easiest to read on desktop.

## Running locally

Requires **Node.js 22 or later** and **npm 10.9.2 or later**.

```bash
git clone https://github.com/BrandanMahaffey/LWG-Guides.git
cd LWG-Guides
npm ci
npx quartz plugin install
npm run preview
```

Open **http://localhost:8080**. Use the preview command for local browsing; a production build uses the `/LWG-Guides/` path expected by GitHub Pages.

## Editing and deployment

See the [editing guide](docs/editing.md) for content locations, graphics updates, and deployment details.

| Location                    | Purpose                                                       |
| --------------------------- | ------------------------------------------------------------- |
| `content/`                  | Guides, homepage, and graphics landing pages                  |
| `quartz/static/Graphics/`   | Published SVGs and the interactive HTML/CSS/JavaScript viewer |
| `quartz/styles/custom.scss` | Site-specific styling                                         |
| `quartz.config.yaml`        | Site settings and plugin configuration                        |
| `quartz/`                   | Quartz framework code, alongside the site customizations      |
| `scripts/`                  | Graphics preparation and maintenance utilities                |

GitHub Actions builds and deploys the site when changes are pushed to `main`.

## Built with

The publishing framework is [Quartz v5](https://quartz.jzhao.xyz/), by [Jacky Zhao and contributors](https://github.com/jackyzha0/quartz). This repository adds the LWG coaching material, interactive graphics viewer, and site-specific presentation.

Quartz's original attribution is retained in [LICENSE.txt](LICENSE.txt). Upstream framework documentation is available on the [Quartz website](https://quartz.jzhao.xyz/).
