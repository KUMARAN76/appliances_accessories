# Stage 3 — Products and product details

This checkpoint continues from Stage 2. It retains the original product card and detail-page visual components and connects the public Products and Product Detail routes to the JSON catalogue repository.

## Included
- JSON-backed product listing and detail pages
- Category filtering, search, sorting and pagination
- Related products on product detail pages
- Condition labels for used, seconds and refurbished inventory
- Existing product card, image, price and availability presentation retained

## Run locally
From this project root:

```powershell
npm install
npm run dev
```

## Verification note
The JSON data and archive structure were checked. A production build could not be verified in the build environment because dependencies were not installed and the environment could not resolve the `zod` package required by the shared workspace. Please run `npm install` and `npm run build` locally before treating this checkpoint as production-ready.

## Configuration still required in later stages
Business contact settings, WhatsApp number, email submission and the general enquiry flow are handled in later stages. Product WhatsApp integration is part of Stage 4.
