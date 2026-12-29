# paperhwi.github.io — Jong-Hwi Kim (김종휘)

Personal research hub, project portfolio, publication index, Markdown thoughts archive, and **MediBioDraft** consulting page for **Jong-Hwi Kim** (School of Biological Sciences, Seoul National University).

Built as a **zero-build static multi-page site** combining the warm-paper + deep-navy/teal editorial palette of the original `paperhwi.github.io` backbone with the minimalist hairline structure of `joonanlab.github.io`.

## Site Map

- `/` (`index.html`) — Home: Who I am, interactive 5-pillar research manifold, project/publication snapshot strip, 5 research pillars, recent milestones, and latest notes.
- `/projects/` — Research Portfolio: 5 signature pillars with interactive HTML5 canvas visualizations (`Pause`/`Resume`) + complete filterable 11-project ledger.
- `/publications/` — Peer-reviewed articles (2026) and active 1st-author manuscripts under submission/preparation, with category filters, live search, and expandable bilingual plain-language summaries.
- `/notes/` — Markdown-powered thoughts & essays archive (`notes/posts/*.md`), individual essay reader (`notes/post.html`), and in-browser Markdown Draft Studio (`notes/write.html`).
- `/about/` — Researcher profile, research philosophy, education/leadership/grants timeline, and wet-lab + dry-lab toolkit.
- `/consulting/` — Preserved **MediBioDraft** clinical & omics consulting landing page (Services, Methods, Pricing, FAQ, and Formspree inquiry form).

## How to Write & Publish a New Note

1. Open `/notes/write.html` in your browser (or create a file directly in `notes/posts/YYYY-MM-DD-your-slug.md`).
2. Add standard frontmatter at the top:
   ```markdown
   ---
   slug: my-note-slug
   date: 2026-12-30
   category: Essay
   titleKo: 한글 제목
   titleEn: English Title
   summaryKo: 한 줄 요약
   summaryEn: One-line summary
   tags: [Single-Cell, AI]
   ---
   ```
   *(Optional: add `<!-- lang:en -->` inside the Markdown body to provide separate Korean and English versions; if omitted, the same body displays in both modes.)*
3. Sync the index by running:
   ```bash
   node scripts/build-notes.mjs
   ```
   *(Or manually paste the JSON object into `notes/index.json` via GitHub Web UI.)*
4. Commit and push to `main` — GitHub Pages updates automatically with no build pipeline needed.

## Adding Your Profile Photo

Place a portrait image at `assets/img/profile.jpg`. Both `/about/` and `/consulting/` will automatically display it instead of the `JHK` architectural monogram fallback.

## Editing Projects or Publications

All structured bilingual entries for `/`, `/projects/`, and `/publications/` live in one file: `assets/js/data.js`.

## Local Preview

```bash
python -m http.server 8000
```
Then visit `http://localhost:8000/`.
