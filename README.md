# Arpan Chatterjee: profile site

[![Deploy to GitHub Pages](https://github.com/btwseeu78/arpan-profile/actions/workflows/deploy.yml/badge.svg)](https://github.com/btwseeu78/arpan-profile/actions/workflows/deploy.yml)

Live at **[btwseeu78.github.io/arpan-profile](https://btwseeu78.github.io/arpan-profile/)**. A single static page built with [Astro](https://astro.build).

## Edit the content

| To change | Edit |
| --- | --- |
| Jobs and the timeline | `src/data/work.yaml` |
| Projects | `src/data/projects.yaml` |
| Open source | `src/data/open-source.yaml` |
| Skills | `src/data/skills.yaml` |
| Everything else on the page | `src/pages/index.astro` |
| Colours, type and spacing | `src/styles/tokens.css` |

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
