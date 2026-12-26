# Super Task Busters — Decap CMS setup

## What this adds
- A private publishing interface at https://supertaskbusters.com/admin/
- One News & Insights collection with four categories: Property Care Guides, Seasonal & Local Updates, Industry Insights, and STB & Community.
- Draft control: stories are not displayed publicly unless “Publish this story” is enabled.
- Story images stored in the repository under images/news.

## One-time account connection
1. Create a free Decap Turbo account at https://decapcms.org/turbo/ and create an organization.
2. In the organization, open **Git connection** and install/authorize the Decap Turbo GitHub App for the SuperTaskBusters repository.
3. Create a Turbo site using:
   - Provider: GitHub
   - Repository: SuperTaskBusters/Super-Task-Busters-839b1
   - Branch: stb-hustle-bee-rebuild
   - Config path: admin/config.yml
   - Admin URL: https://supertaskbusters.com/admin/
4. Copy the Site ID shown on the Turbo site's Overview page.
5. Replace REPLACE_WITH_STB_TURBO_SITE_ID in admin/config.yml with that Site ID and commit the config.
6. Sign in at https://supertaskbusters.com/admin/ and create a test draft. Confirm it appears in the CMS but not on the public site. Then publish a test story only after reviewing it.

The CMS application is open source and free. Decap Turbo's Free plan currently allows one site and one seat. No paid plan is needed for the initial single-editor setup.

## Publishing workflow
1. Open /admin/ and choose **News & Insights**.
2. Create a story, select its category, add a short description, date, article text, and optional image.
3. Leave **Publish this story** off while drafting.
4. Review the story. Turn on **Publish this story** only when ready for public release.
5. Save. GitHub receives the content change and Netlify rebuilds the site.

## Content categories
- Property Care Guides
- Seasonal & Local Updates
- Industry Insights
- STB & Community

Use **STB & Community** for company announcements, milestones, community involvement, partnerships, and operational updates such as the license-plate announcement.

## Important
Decap Turbo is the optional hosted authentication and GitHub proxy. It is not the CMS itself. The CMS remains Decap CMS and content remains in this GitHub repository. The Turbo Site ID must be added before the live admin login can authenticate.
