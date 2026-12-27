# Arpan Chatterjee: profile site

[![Deploy to GitHub Pages](https://github.com/btwseeu78/arpan-profile/actions/workflows/deploy.yml/badge.svg)](https://github.com/btwseeu78/arpan-profile/actions/workflows/deploy.yml)

Live at **[btwseeu78.github.io/arpan-profile](https://btwseeu78.github.io/arpan-profile/)**. A single static page built with [Astro](https://astro.build).

## Edit the content

| To change | Edit |
| --- | --- |
| Jobs | `src/data/work.yaml` |
| Projects | `src/data/projects.yaml` |
| Open source | `src/data/open-source.yaml` |
| Skills | `src/data/skills.yaml` |
| Everything else on the page | `src/pages/index.astro` |
| Colours, type and spacing | `src/styles/tokens.css` |
| The drawing | `public/figure/module.js` |

The build fails if an entry in a data file is missing a field.

## Run it

Needs Node 22.23.4 or newer.

```bash
npm ci
npm run dev                     # http://localhost:4321/arpan-profile/
npm run build && npm run check  # build, then check links and content
```

## Publish

Every push to `master` builds, checks and publishes the site through `.github/workflows/deploy.yml`.

## The drawing

`public/figure/module.js` is drawn on the engine of [Hairline](https://github.com/lucasmarkes/hairline) by Lucas Markes (MIT). `kernel.js` is that engine, unchanged. `src/figure/still.svg` is the resting pose, shown when JavaScript is off. If you change the drawing, copy the new resting SVG there too.
