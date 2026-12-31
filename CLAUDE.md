# CLAUDE.md

Academic portfolio of Md. Nayeem Hasan Pramanik (PhD researcher, Agricultural Economics, BAU).
Live at https://nayeem-econ.github.io (GitHub Pages, branch `main`, root). Static site: no build step, no dependencies.

The owner writes in Bengali or Banglish. Reply in Bengali. Code, commit messages and site text stay in English.

## Files

| File | Role |
|---|---|
| `data.js` | **All site content** in `window.SITE`. Almost every update is an edit here. |
| `main.js` | Builds the whole page from `data.js`. Also: ORCID sync, Google Doc counts, gallery carousel, lightbox, contact form, theme. |
| `index.html` | Section shells and nav (filled by `main.js`), plus the SEO head: meta tags and hand-written JSON-LD (`ProfilePage` + `Person`, with `sameAs` profile links). Keep the JSON-LD in step when `profile` or `links` in `data.js` change. The name, role and photo are also written statically so crawlers see them without JavaScript. |
| `style.css` | Design. Header comment describes the visual idea. Uses `light-dark()` for both themes. |
| `cv.html` | Printable A4 CV built from `data.js` by `cv.js` (Print → Save as PDF). |
| `tools/google-doc-pipeline-sync.gs` | Apps Script in the private manuscript Google Doc; serves only counts + date as JSON. |
| `README.md` | Owner's update guide, in Bengali. Keep it in step when a workflow changes. |
| `sitemap.xml` | Lists the home page (with the profile photo as an image entry), `cv.html` and every paper PDF. Add new PDFs here; update `lastmod` on content changes. |
| `_config.yml` | Tells GitHub Pages (Jekyll) to leave `CLAUDE.md`, `README.md` and `tools/` off the live site. |

Assets: `assets/img/gallery/`, `assets/img/certificates/`, `assets/img/references/`, `assets/papers/` (paper PDFs), `assets/docs/` (letters).

## Design

Charcoal panels (`--deep1..3`) on soft warm white, deep blue links and buttons (`--accent`, `--blue`) and one restrained gold accent (`--gold`, `--brass`). The owner chose this for reading comfort after rejecting green and all-navy palettes; show real screenshots of options before changing it. Keep body text at 15.5–17px with line height about 1.7, in `--ink` or `--soft-ink`, not `--muted`. All colours are variables at the top of `style.css`; `cv.html` has its own copies. Source Serif 4 headings, Inter text. Running paragraphs are justified with hyphenation, except gallery captions and everything on phones (≤640px), where justifying leaves wide word gaps.

## Content rules for `data.js`

- **Newest item first** in every list (news, publications, gallery, training, conferences).
- Text in double quotes; inline HTML allowed (`<em>` for journal names in news, `<b>` in bio).
- The owner's name is bolded only when written exactly `Pramanik, M. N. H.` in `authors`.
- Publication fields: `year, status, authors, title, journal, date, details, badge, doi, pdf, summary`.
  `badge: "Scopus Q1"` counts toward the Q1 stat. `date` is short (`"17 Nov"`). With no DOI, `details` holds volume/issue/pages/ISSN.
  `summary` is the "Key finding": 1–2 plain sentences with the paper's actual numbers.
- A new published paper normally also gets a `news` line (`"Mon YYYY"`, text with `<em>Journal</em>`).
- Stats are counted automatically (`auto:` keys): published papers, Q1 badges, conferences, and experience entries without `supervisor`. Do not hard-code numbers.
- Gallery entry: `{ src, title, caption, category, place }`. Caption ends with the date in parentheses.
  Existing categories: `Fieldwork`, `MIXTAPE Project`, `PhD Seminar`, `Conference`, `Certificates & Awards`, `Training`. Filter tabs are built from these.
- Training entry: `{ date, title, org, type, text, cert }`. `cert` adds a "View certificate" button.
- Conference entry: `{ title, cert, event, date }`.
- Peer review: ORCID adds reviews by itself. The `data.js` line is the fallback; `issn` links the two.
- `collaborate` is the invitation above the contact form (`title`, `text`, `items` of `{ icon, label, text }`; icons `people`, `chart`, `doc`, `compass`).
- Reference emails are shown publicly: add one only with that person's permission.
- Under review / ongoing papers are **not** listed by title. They live in the restricted Google Doc (`manuscriptDoc`). The counts in `data.js` are fallbacks only; the live numbers come from `countsUrl`.

## Assets

- Gallery photos: JPG, about 1200×900 (4:3, long side ≤1400 px), under ~400 KB.
- Certificates: JPG, long side ≤1600 px, under ~400 KB.
- Reference portraits: 240×240 JPG.
- File names: lowercase-kebab with place/event and year, e.g. `nikli-kishoreganj-field-survey-2026.jpg`.
- Resize and compress with Python PIL before committing. Never commit phone originals (3–5 MB).
- **Never commit the CV PDF**: the repo is public. The CV stays in Google Drive (Restricted); `profile.cv` holds its link.
- The profile photo is `assets/img/md-nayeem-hasan-pramanik.jpg` (the file name carries the name for Google Images). It is referenced in `data.js`, in `index.html` (static `src`, `og:image`, `twitter:image`, JSON-LD) and in `sitemap.xml`; change all of them together. `assets/img/profile.jpg` is a copy at the old address, which the Econbeats blog loads: keep it and replace it together with the main photo. To force a refresh after replacing it, add or bump a `?v=` query in `data.js` and the favicons' `?v=` in `index.html`.

## Automatic parts (do not break)

- **ORCID sync** (`orcidSync: true`): new works and peer reviews from ORCID 0000-0001-8731-4042 appear on load; Crossref fills details for DOIs. Existing papers are matched by DOI or title.
- **Google Doc counts**: `main.js` fetches `manuscriptDoc.countsUrl` (must be a `script.google.com` URL). Doc section titles ("1. Under review", "2. Ready to submit", "3. In progress…", "4. PhD…") drive the counting.
- **Contact form**: FormSubmit (`profile.formEndpoint`) with a honeypot field.

## Security

- `index.html` and `cv.html` carry a Content-Security-Policy meta tag. A new outside source (an API, font, image host or embed) is blocked until it is added there; the inline theme script in `index.html` is allowed by its sha256 hash, so recompute the hash if that line changes. Keep other scripts in files, not inline.
- Text from ORCID and Crossref goes through `esc()` in `main.js` before it reaches the page.
- Certificates and letters are public: cover parents' names, ID numbers, phone numbers and addresses with a solid box before committing.

## Working conventions

- Commit messages: one plain sentence, capitalised, no prefix, says what changed (e.g. "Add PLOS One reviewer confirmation letter").
- Work on the session's `claude/...` branch; the owner merges through a pull request.
- Check a visual change with Playwright (light and dark, desktop and ≤640 px mobile) before pushing.
