# Dede Kurniawan Portfolio

Bilingual static portfolio built with Astro, TypeScript, and Tailwind CSS. The site is statically generated for `/en/` and `/id/`; the root route selects a language from the saved preference or browser language.

## Local development

Requires Node.js 22 or newer.

```sh
npm install
npm run dev
```

Run `npm run build` to type-check and build the static site into `dist/`.

## Content

Structured JSON entries live under `src/content/`. Each record has a stable `id`; project and experience technology references use IDs from the central `technologies` collection. Required references and duplicate IDs are checked during static generation. See `docs/OWNER_CONFIRMED_BASELINE.md` for the latest profile facts when older planning notes conflict. The article publication is represented as one activity record and reused on the homepage feed.

The initial content set contains three selected projects, two Wirecard roles, two AWS credentials, and one Medium article. Internal verification notes remain in project records and are not rendered. Movie Xplorer's Collection feature remains unverified. Barcode PM Check documentation uses the verified professional project details; internal database schema, authentication, and production infrastructure are out of scope.

## Firebase deployment

The GitHub Actions workflow builds and deploys the `dist/` directory when changes reach `main`. Configure repository secrets `FIREBASE_SERVICE_ACCOUNT` and `FIREBASE_PROJECT_ID` before enabling deployment. No credentials belong in this repository.
