# Subhasis Behera — Portfolio

Single-file portfolio site (`index.html`): plain HTML, CSS and vanilla JS. No build step.

## Files
- `index.html` — the whole site
- `showreel-w.mp4` — showreel video
- `Subhasis_Behera_Resume.pdf` — resume
- `assets/` — photos and Case 5 app screens

## Run locally
Open `index.html` in a browser, or run `npx serve .`

## Deploy (Cloudflare Pages, connected to this repo)
- Build command: none. Output directory: `/` (leave blank).
- Push to `main` = production. Any other branch = a preview URL for testing (UAT).

## Workflow
1. Make changes on a branch (e.g. `staging`).
2. Open the preview link Cloudflare gives that branch and run the checklist: phone/tablet/laptop widths, all links, video, resume, case study tabs, Chrome and Safari.
3. Merge to `main` when it passes.

See `DESIGN-SYSTEM.md` for colours, type and components.

## Editing the text (admin)

Site text lives in `content/*.json` and is edited at `/admin` (Sveltia CMS).
Edits are saved to the `staging` branch; merge `staging` into `main` to publish.
