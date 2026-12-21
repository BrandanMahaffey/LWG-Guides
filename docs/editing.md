# Editing the LWG guides

The published site is built from `content/`. This document stays in the repository; it is not a page on the site.

## Local setup

Install Node.js 22 or later and npm 10.9.2 or later, then run:

```bash
git clone https://github.com/BrandanMahaffey/LWG-Guides.git
cd LWG-Guides
npm ci
npx quartz plugin install
npm run preview
```

Open http://localhost:8080. See [Preview changes](#preview-changes) for how the preview server handles local URLs.

## Where things live

Paths below are relative to the repository root.

| Change                                                  | Location                                                    |
| ------------------------------------------------------- | ----------------------------------------------------------- |
| Homepage introduction and resource links                | [`content/Index.md`](../content/Index.md)                   |
| Guide content and guide listing                         | [`content/Guides/`](../content/Guides/)                     |
| Graphics landing pages and descriptions                 | [`content/Graphics/`](../content/Graphics/)                 |
| Site title, sidebar settings, footer links, and plugins | [`quartz.config.yaml`](../quartz.config.yaml)               |
| Site-specific styles                                    | [`quartz/styles/custom.scss`](../quartz/styles/custom.scss) |
| Published graphics and viewer                           | [`quartz/static/Graphics/`](../quartz/static/Graphics/)     |

Quartz framework code and site customizations live in `quartz/`. The `scripts/` directory contains the graphics embedding utility and its helper.

The root `Static/Graphics/` directory contains separate SVG exports. The site publishes the files under `quartz/static/Graphics/`, not those exports.

## Preview changes

From the repository root:

```bash
npm run preview
```

Open **http://localhost:8080**. The preview server watches content changes and rebuilds the site.

Use this command rather than serving a production build at the local root. Production output uses the `/LWG-Guides/` base path for GitHub Pages.

## Add a guide

1. Copy [`content/templates/Guide Template.md`](../content/templates/Guide%20Template.md) into `content/Guides/` with a descriptive filename.
2. Write the guide and set `draft: false` when it is ready to publish.
3. Add links to both `content/Index.md` and `content/Guides/index.md`.
4. Preview the guide and follow its links before deploying.

In the homepage, frontmatter `title` sets the browser title; the Markdown heading sets the visible heading.

## Update a graphic

Edit the SVG and viewer files in `quartz/static/Graphics/`. Viewer behavior is shared in `viewer.js`; styling is in `viewer.css`.

After changing an SVG, update the copy embedded in its HTML viewer:

```bash
node scripts/inline-graphics.mjs
```

Preview both viewers directly:

- http://localhost:8080/static/Graphics/decision_making_skeleton.html
- http://localhost:8080/static/Graphics/Opening_Response_Guide.html

Keep `data-router-ignore` on links to standalone HTML viewers so Quartz's single-page navigation does not intercept them. Check that the graphic loads, pan/zoom and fit-to-screen work, and Back/Home navigation still works. Existing Home links point to the published site.

Graphics landing pages use `cssclasses: [graphic-page]`. Keep the `description` in frontmatter consistent with the visible `<p class="page-subtitle">` text.

## Build and deploy

For a production build:

```bash
npx quartz build
```

Output goes to `public/`. The [GitHub Actions workflow](../.github/workflows/deploy.yml) installs dependencies and plugins, builds the site, and deploys it to GitHub Pages on pushes to `main`.

Review and commit only the files you intend to publish, then push `main`. Do not use `v5:main`: that pushes a different local branch.

For a fresh checkout, complete [Local setup](#local-setup) before previewing or building.

## Troubleshooting

If the explorer sidebar keeps an old folder state, remove the `fileTree` entry under **DevTools → Application → Local Storage**, then refresh.

For framework configuration and plugin documentation, see the [Quartz documentation](https://quartz.jzhao.xyz/).
