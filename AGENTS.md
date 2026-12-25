# Site de Champmillon (maquette)

Prototype of what the website of Champmillon, a small French commune, could look like. It is **not** the official site.
It may become the real one later, with other content, and possibly without news. So:

- `MAQUETTE` in `src/config.ts` switches between demo and real site (banner, `noindex`, sitemap, placeholder check). Only change it when the user asks, by following the `passage-en-prod` skill.
- Every section must work empty. Actualités, alertes and journal are optional: templates hide or explain an empty collection, never assume an entry exists.
- Commune-specific text belongs in `src/content/`, not in templates.

## Content rules

- Never present an invented fact as real: names, opening hours, prices, dates, council decisions, phone numbers. Fictional demo content says so in its text (« Exemple fictif »). A missing fact is written « à compléter » and listed in `A-COMPLETER.md`.
- The site and the repository are public: no personal data about residents.
- Site text, content field names, `.pages.yml` labels and commit messages are in French. Code comments are in English.
- Use the `contenu` skill to add or change content.

## Things that break silently

- `.pages.yml` (Pages CMS forms) and `src/content.config.ts` (schemas) describe the same fields: change both together. A field missing from `.pages.yml` can be lost when a contributor saves the form.
- Section links (`/mairie/#horaires-et-contact`) come from `##` titles. Renaming a title breaks them; `npm run verif` catches it.
- The site is served from `/champmillon/` on GitHub Pages. Write links as `/mairie/`: `src/middleware.ts` adds the prefix.
- Opening hours appear in both `src/content/reglages/site.yaml` and `src/content/pages/mairie.md`.
- `src/content/` is left out of Prettier on purpose, because contributors edit it.

## Commands

- `npm ci` if `node_modules/` is missing (Node 22.23.4+).
- `npm run verif`: formatting, types, build, internal links. Run it before every commit; CI runs the same.
- `npx astro dev --background`, then `npx astro dev status | logs | stop`.
- For a visual change, look at the page at phone and desktop widths.

## Publishing

A push to `main` publishes the site. Work on a branch and open a pull request when the user asks for one.
Contributors using Pages CMS commit straight to `main`, so pull before starting.

Astro documentation: https://docs.astro.build
