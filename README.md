# Little War Game Guides

I use these guides when coaching new and intermediate [Little War Game](https://www.littlewargame.com/) players. They give me something to share when the same questions come up about build orders, scouting, and transitions.

[Read the guides](https://brandanmahaffey.github.io/LWG-Guides/).

## What's here

- The [opening guides](content/Guides/) cover Rax, 2 Den, Beast, and 1-1-1 builds. They include build tables and scouting reactions.
- The [Opening Response Guide](https://brandanmahaffey.github.io/LWG-Guides/static/Graphics/Opening_Response_Guide.html) is a decision tree for recognizing and responding to early pressure.
- The [Decision Making Skeleton](https://brandanmahaffey.github.io/LWG-Guides/static/Graphics/decision_making_skeleton.html) maps out how to think about build-order transitions.

Both graphics open in a fullscreen viewer. You can pan, zoom, and fit the graphic to the screen. They're easiest to read on desktop.

## Running locally

Install Node.js 22 or later and npm 10.9.2 or later, then run:

```bash
git clone https://github.com/BrandanMahaffey/LWG-Guides.git
cd LWG-Guides
npm ci
npx quartz plugin install
npm run preview
```

Open http://localhost:8080. Use `npm run preview` when browsing locally. Production builds use the `/LWG-Guides/` path for GitHub Pages.

## Editing and deployment

The [editing guide](docs/editing.md) explains where to change content, how to update graphics, and how to deploy the site.

| Location                    | Purpose                                                       |
| --------------------------- | ------------------------------------------------------------- |
| `content/`                  | Guides, homepage, and graphics landing pages                  |
| `quartz/static/Graphics/`   | Published SVGs and the interactive HTML/CSS/JavaScript viewer |
| `quartz/styles/custom.scss` | Site-specific styling                                         |
| `quartz.config.yaml`        | Site settings and plugin configuration                        |
| `quartz/`                   | Quartz framework code, alongside the site customizations      |
| `scripts/`                  | Graphics preparation and maintenance utilities                |

GitHub Actions builds and deploys the site on pushes to `main`.

## Built with

The site uses [Quartz v5](https://quartz.jzhao.xyz/), by [Jacky Zhao and contributors](https://github.com/jackyzha0/quartz). The LWG coaching material, interactive graphics viewer, and site styling are specific to this project.

[LICENSE.txt](LICENSE.txt) retains Quartz's original attribution. See the [Quartz website](https://quartz.jzhao.xyz/) for framework documentation.
