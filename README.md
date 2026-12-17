# Appliance Parts — Static Website (Stage 1 Foundation)

This project is derived from the supplied `appliance-parts-site.zip`. The existing public React pages, layouts, visual components, CSS theme, fonts and assets are retained as the design baseline.

## Stage 1 scope

- Separate frontend workspace from the original API/admin application.
- Preserve the existing public routes: Home, Products, Product Details, Services, About, Contact and Enquiry.
- Preserve the original visual design and reusable components.
- Remove admin routes and admin-only source files from this static project.
- Keep the shared package because the current public pages still use its DTOs and helpers.

## Important current limitation

This is the Stage 1 foundation, not the finished static site. Public product, category, service, settings and enquiry flows still contain API-backed calls inherited from the original project. Stages 2–4 will replace those with JSON-backed data and static-compatible email/WhatsApp enquiry flows. Do not deploy this checkpoint as the final site.

## Install and run

Use Node.js 22.12 or newer. From this folder run:

```bash
npm install
npm run dev
```

Build: `npm run build`

The Vite API proxy is disabled by default. To temporarily connect to a development API, set `VITE_DEV_API_PROXY` to its base URL before starting Vite.


## Stage 5 update

A JSON-driven Projects / Works gallery is available at `/projects`. Edit `apps/web/public/data/projects.json` to manage project entries. See `STAGE-5-README.md` for details.

## Final verification (Stage 6)

See `STAGE-6-VERIFICATION.md` for verified checks, limitations and local commands. The production build and browser behaviour have **not** been certified in the build environment because npm registry access timed out. Run `npm install`, `npm run typecheck`, and `npm run build` locally before deployment.
