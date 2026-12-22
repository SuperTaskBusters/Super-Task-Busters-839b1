# Super Task Busters Website

The live STB website is a lightweight HTML, CSS, and JavaScript site built for Netlify.

## Start here

- **Homepage:** `index.html`
- **Residential page:** `residential.html`
- **Commercial page:** `commercial.html`
- **Shared styling:** `style.css`
- **Navigation, page interactions, and analytics events:** `script.js`
- **Build configuration:** `build.cjs` and `netlify.toml`
- **Search engine files:** `robots.txt` and `sitemap.xml`
- **Privacy and terms:** `privacy.html` and `terms.html`
- **Brand images:** `images/`

For a practical guide to making edits safely, see [docs/EDITING-GUIDE.md](docs/EDITING-GUIDE.md).

## How the site is built

This project uses a static build. Netlify runs the build script, which copies the required site files into `dist/`. Edit the source files in the repository root; do not edit generated files in `dist/`.

## Customer requests

The request forms are embedded from Jobber. Their fields, consent settings, and hosted-form behavior are configured in Jobber, not in the website's HTML. The website controls where the form appears and how customers reach it.

Google Tag Manager is installed with container ID `GTM-NTHXGLWC`. The site emits non-PII request-intent and Jobber-form-availability events; those events are not proof of a submitted lead or sale.

## Brand direction

- Positioning: **Property care, made easier.**
- Brand slogan: **Your Tasks, Our Mission.**
- Preserve the supplied STB logo artwork in `images/`.
- See [DESIGN.md](DESIGN.md) for the design and content standards.

## Safe editing workflow

1. Make changes on a working branch, not directly on the production branch.
2. Preview the result with a Netlify Deploy Preview.
3. Check desktop and mobile layouts, navigation, links, and the Jobber form.
4. Merge only after review and approval.
