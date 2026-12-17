# Stage 6 — Verification and deployment readiness

## Checks completed in the build workspace

- ZIP archive from Stage 5 extracted successfully.
- All 8 JSON files under `apps/web/public/data` parsed successfully.
- Expected public route components are present: Home, Products, Product Details, Services, Projects, About, Contact, Enquiry and Not Found.
- Product catalogue repository and business settings load data from `/data/*.json`.
- Project gallery loads from `/data/projects.json`.
- No direct API request was found in the public page components, public enquiry feature, public layout or settings provider. Remaining `fetch()` calls are for static JSON files.

## Checks not completed

- `npm install` did not complete in the build environment because package registry access timed out.
- Consequently, TypeScript checking, automated tests, Vite production build, browser testing and deployment preview could not be run.
- This package does not include a generated `package-lock.json`. Generate it locally with `npm install` from the project root, then use `npm ci` for subsequent clean installations.

## Local verification instructions

From the extracted project root:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Open the local URL printed by Vite. Check the public routes `/`, `/products`, `/projects`, `/about`, `/services`, `/contact` and `/enquiry`.

Before publishing, replace sample product/project records and placeholder contact details in `apps/web/public/data/`. Confirm WhatsApp phone number and email address in `business.json`. Email links open the visitor's email application; direct form-to-inbox delivery requires an external email service or backend.

## Status

Stage 6 is **partially verified**, not fully passed. Do not treat this package as production-certified until the local commands above pass and the site has been tested in a browser.
