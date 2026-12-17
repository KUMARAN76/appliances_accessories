# Stage 5 — Remaining public website sections

This stage adds the Projects / Works gallery and links it into the existing public navigation. Existing Home, Products, Product Details, Services, About, Contact and Enquiry pages remain in place. The original navy/orange visual language, typography, layout shell, reveal animation and appliance line illustrations are reused.

## Projects content

Edit `apps/web/public/data/projects.json` to add, update or hide project entries. Each entry supports `id`, `title`, `slug`, `category`, `summary`, `description`, `date`, `location`, `images`, `featured` and `status`. Set `status` to `draft` to hide an entry. Images should be placed under `apps/web/public/images/projects/` and referenced with a path such as `/images/projects/ac-installation.webp`.

The gallery includes category filters and responsive cards. When a project has no image, the existing appliance line-art component is used instead. The page directs visitors to the existing contact and enquiry flows.

## Routes updated

- Added `/projects`.
- Added Projects to the desktop/mobile main navigation and footer page links.

## Notes

The included project entries are clearly labelled sample content. Replace them with genuine, customer-approved work descriptions and photographs before publishing. No claim is made that these sample jobs were actually completed.
