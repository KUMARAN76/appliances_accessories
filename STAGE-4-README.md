# Stage 4 — Enquiry and communication

## Included
- Product-specific enquiry context on the enquiry page.
- Customer details and message form with client-side validation.
- WhatsApp click-to-chat URL with the enquiry details prefilled.
- Email `mailto:` link with a prefilled subject and body.
- Clear success/next-step state explaining that the visitor must press Send in WhatsApp or their email application.
- Static business settings loaded from `/data/business.json`.
- Home page categories, featured products and services now load from the JSON catalogue instead of API endpoints.
- Services page now loads from `services.json`.

## Configure before publishing
Edit `apps/web/public/data/business.json` and set at least:
- `businessName`
- `phone`
- `whatsappNumber` (include country code, e.g. `91XXXXXXXXXX`)
- `email`
- `address` and `mapUrl` if applicable

## Email behaviour
This is a static website. The email option opens the visitor's configured email application using `mailto:`. It does not send or store an email on its own. Direct server-side email delivery requires a backend or an external form/email service, which is not part of this static-only stage.

## Validation
- Source-level inspection confirms public pages no longer call the API for products, categories, services, settings or enquiries.
- ZIP integrity and JSON parsing were checked.
- A full Vite/TypeScript build was not run because dependency installation could not complete in the build environment. Run `npm install` and `npm run build` locally before deployment.
