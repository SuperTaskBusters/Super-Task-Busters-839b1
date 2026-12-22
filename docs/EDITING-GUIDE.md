# Editing the STB Website

This guide is for making small content and design changes without needing to understand the whole project.

## Quick file map

| What you want to change | File |
|---|---|
| Homepage wording and sections | `index.html` |
| Residential page wording and sections | `residential.html` |
| Commercial page wording and sections | `commercial.html` |
| Colors, fonts, spacing, layout, responsive behavior | `style.css` |
| Mobile navigation, scroll behavior, form iframe accessibility, analytics events | `script.js` |
| Which files are copied into the production build | `build.cjs` |
| Netlify build and publish settings | `netlify.toml` |
| Search engine page list | `sitemap.xml` |
| Search crawler instructions | `robots.txt` |
| Privacy wording | `privacy.html` |
| Website terms | `terms.html` |
| Brand image files | `images/` |

## Editing text

Open the relevant HTML file and search for the exact sentence or heading. Change only the text inside the relevant element. Keep the surrounding tags and IDs intact.

Important page anchors include:
- Homepage: `#services`, `#how-it-works`, `#about`, `#contact`
- Residential: `#services`, `#ongoing-care`, `#contact`
- Commercial: `#services`, `#contact`

Do not rename an ID unless every link pointing to it is updated too.

## Editing the design

Open `style.css` and search for the component or class name. Shared design tokens are at the top in `:root`, including the brand colors and font families.

Prefer changing an existing rule over adding a duplicate override at the bottom. If a new section is needed, add a clear comment heading and keep related desktop and mobile rules together.

## Editing forms

The Jobber request form is third-party content. Change form questions, required fields, marketing consent, and submission behavior inside Jobber. Do not attempt to recreate or override Jobber's form fields with website JavaScript.

The website's contact sections contain the Jobber embed and a direct hosted-form fallback. Keep both available.

## Editing analytics

The site uses Google Tag Manager container `GTM-NTHXGLWC`. In `script.js`, the custom events `stb_request_intent` and `stb_jobber_form_loaded` are intent/availability signals only. Never add customer names, emails, phone numbers, property addresses, form answers, or other personal information to analytics events.

## Build and deployment

- Source files live in the repository root.
- `build.cjs` copies required files into `dist/`.
- `dist/` is generated output; do not manually edit it.
- Netlify builds and publishes the configured branch.
- Use a deploy preview to test changes before merging.
- Do not change the Netlify production branch, DNS, domain settings, Jobber integration, or live service settings as part of a routine content edit.

## Before publishing a change

- Confirm all internal links still point to real sections/pages.
- Confirm each page still has one clear H1.
- Check desktop and mobile layouts.
- Test navigation and request buttons.
- Confirm the Jobber form and fallback link remain available.
- Check that no form data or personal information is sent to analytics.
- Review the Netlify deploy preview before merging.
