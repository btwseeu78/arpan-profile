# Profile redesign: design

Date: 2026-12-27. Status: built. Arpan handed over the remaining choices and approved publishing without a preview.

"Decided" marks Arpan's choices. "Call" marks a choice made for him that he can overturn.

## Intent

Replace the current profile page, which looks like a documentation manual, with one that looks designed and is remembered for one thing: Arpan builds AI agents that explain why Kubernetes rollouts fail.

Audience (call, not yet confirmed): recruiters and engineering managers deciding whether to get in touch. The one action is emailing him.

## Goals

- In 10 seconds a visitor understands k8s-ops, then sees that he has worked at scale.
- A non-engineer can follow the first screen.
- Every existing fact, link and job stays available, with much less on screen at once.
- Adding a job, project or contribution means editing a content file, not layout code.

## Non-goals

- No blog, extra pages, search, contact form, analytics or resume download.
- No live agent. The drawing is a scripted illustration.

## Anti-goals

- Looking like a CNCF project site: no blue, no grid of cubes, no Kubernetes wheel (decided: "feels copied").
- Looking like a documentation template.
- Any invented metric, quote, logo or claim.

## Constraints

- Decided: hosted on GitHub Pages, static files only, at `https://btwseeu78.github.io/arpan-profile/`. All asset paths must work under `/arpan-profile/`.
- The repository is public. `Arpan_Chatterjee_Resume_1.docx` contains a mobile number that was deliberately removed from the site. Never commit the file or publish the number.
- A push to `master` deploys. Work stays on a branch, and Arpan approves a local preview before anything is merged or pushed to `master`.

## Approaches

| Approach | Trade-off |
| --- | --- |
| One hand-written HTML page | Nothing to maintain, but content is edited in HTML and growth is awkward |
| Restyle the current Zensical site | Keeps Markdown and search, but fights the documentation layout |
| **Astro static site (decided)** | Content in separate files and room to grow, at the cost of a Node toolchain |

Look: Blueprint (blue) was rejected as CNCF-like. Station signs was not chosen. Warm paper was liked. **Drafted paper, the middle version, was decided.**

## The page

One page, in this order. Copy below is a draft (call); facts come from the current `docs/index.md`.

1. **Header:** name; links to k8s-ops, Work, Open source, Contact.
2. **Opening:** headline "I build platforms that explain their own failures". Sentence: "I'm a senior platform engineer. My agent, k8s-ops, checks every Kubernetes rollout and tells you why it broke." Actions: "Email me" (mailto) and "See how it works" (jumps to section 4). The drawing sits on the right, or below the text on phones.
3. **Scale:** "Run at scale, at Renault Nissan": 35 GKE clusters, 10,000+ workloads traced, 99.9% platform uptime, ~30% lower cloud spend.
4. **How k8s-ops works:** five short steps, taken from the current animation: Argo CD syncs a version; Argo Events sees the pod template change; the gateway claims a sandbox; the agent waits up to 10 minutes, then gathers evidence; a card gives the cause and a suggested fix. State plainly that Kubernetes decides pass or fail, the AI only explains, and it never rolls back or restarts anything. Keep the project's technology list.
5. **Open source:** kueue (PR 5815), kubectl-ai (PR 418), trivy-operator (PR 1404), each with one line on what changed and its link; then repo-lister as his own tool, including signed releases.
6. **Work:** five employers, newest first. Each row shows dates, company, role and one result. The row expands to show all of today's bullets and technologies. Expansion uses native `<details>`, so it works without JavaScript.
7. **Skills:** the six existing groups as compact text lists, no tabs or pills. Keep every tool name, since recruiters search for them.
8. **Certifications, education, articles, languages:** short lists. Articles link to Medium.
9. **Contact:** email, LinkedIn, GitHub, Medium, Kolkata, India.

The existing `k8s-ops.svg` animation is retired (call): it is wordy, and section 4 plus the drawing cover the same story.

## The look

Reference: option D in `.superpowers/brainstorm/6990-1798340597/content/look-v2.html` (local only, not in git). Values from it:

- Page `oklch(96% .008 70)`, panels `oklch(98.8% .0045 80)`, text and lines `oklch(23% .014 45)`, light rules the same at 28% opacity.
- Rust `oklch(52% .16 33)` is the only strong colour. It marks the failure in the drawing and nothing decorative.
- General Sans for text and headings (600 for headings), Geist Mono for numbers and dates.
- Thin 1px lines, square corners, no shadows. A faint 24px grid appears only behind the drawing.
- Content capped at 1200px and centred.
- Light only (call). The current light/dark switch goes away.

Build it as a Hallmark redesign using its custom route, since this look is not one of its stock themes. Its floor rules apply: no emoji icons, no all-caps labels, no pills joined by dots. The approved look wins over any theme Hallmark deals.

## The drawing

Made with `hairline-create`, following its rules. It must be a recognisable object, not a diagram, and contain no words; the caption beneath it carries the text. Hairline's single highlight stroke is rust here, set by the site's stylesheet rather than the figure.

Three concepts. Arpan picks one before it is drawn:

1. **Opened module (recommended).** A sealed equipment module standing slightly open. Moving the pointer across lifts it apart into layers; moving up or down picks a layer, and the faulty one is bright. Caption: rollout, events, logs, cause.
2. **Inspection belt.** Crates ride a belt through a gate and one has stopped. Hovering slows the belt so a crate can be inspected. Caption: the app and whether it is healthy.
3. **Case drawer.** A drawer of record cards, one per check, with one standing proud. The card under the pointer rises. Caption: the app and its result.

The still pose must work alone, for touch screens, reduced motion and visitors without JavaScript. Provide a pre-rendered SVG of it in the HTML. Keyboard users get the same information from the caption and section 4.

## How it is built

- Astro 7, static output, no UI framework and no integrations unless one is clearly needed. `site` and `base` set for the address above.
- Content lives in data or Markdown files with a checked schema, separate from layout.
- The only browser JavaScript is the drawing.
- Geist Mono is self-hosted. Check General Sans's licence before putting font files in a public repository; if that isn't allowed, load it from Fontshare with a system fallback.
- Remove the Zensical files (`zensical.toml`, `pyproject.toml`, `requirements.txt`, `docs/`) once their content is moved. Rewrite the README's setup, structure and deployment sections.
- Keep the page title and description, and add social preview tags.

**Supply chain.** The site holds no credentials, so the risk is low but not zero: a compromised package could alter the published page. Commit the lockfile, install with `npm ci`, and split the workflow so the build job has read-only access and only the deploy job can publish.

## Done when

- The build passes and every link resolves under `/arpan-profile/`.
- Every fact, job and link in today's page is present or listed as deliberately dropped.
- Hallmark's checker reports no failures and Hairline's validator passes.
- It works at 375, 1280 and 1920px wide, by keyboard, with reduced motion and with JavaScript off. The headline, sentence and "Email me" are visible at 1280 x 800 without scrolling.
- Text contrast meets WCAG AA.
- The mobile number appears nowhere in the repository or built site.
- Arpan has approved the local preview.

## Settled while building

- Drawing: the opened module.
- k8s-ops has no public repository, so it has no link. The copy calls it "my project" and keeps it apart from the Renault Nissan figures.
- The resume is a link to LinkedIn (Arpan's choice). The file stays out of the repository.

## Left to the builder

Component structure, content file format, exact spacing, phone layout, and tightening copy without changing facts.

## Revision after launch

Arpan's feedback: too much grey and white, and the page should introduce him rather than sell k8s-ops. This overrides the sections above where they differ.

- Opens with who he is and his know-how. The module's five layers are cloud, Kubernetes, delivery, telemetry and security.
- Order: opening, Renault Nissan figures, know-how, work, projects and contributions, background, contact.
- k8s-ops and repo-lister are separate projects with equal space.
- Colours: muted grey-blue with slate bands, rust for the chosen layer. Sand and green was tried and rejected.
- The drawing has no box, caption or tabs: it sits on the page with its five layers named beside it.
- Later: the module drawing was dropped. The opening shows a career timeline built from the job dates, and Work shows full details from the resume without clicking. The page now needs no JavaScript.
- Later still: the intro says what Arpan does (fault-tolerant platforms, migration, release automation), not his job history. Job details fold away under a one-line summary.
