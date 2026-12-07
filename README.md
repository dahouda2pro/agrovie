# Agrovie.org — Next.js starter

A bilingual (French/English), responsive agricultural business website starter.

## Requirements
- Node.js 20.9+ (use a current LTS release)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Create the static website for shared hosting
```bash
npm run build
```
Next.js creates the `out/` directory. Upload the **contents** of `out/` to the hosting account's `public_html/` directory.

## Important hosting and feature limitations
This project is configured with `output: "export"` for ordinary cPanel/shared hosting without Node.js or SSH. Static export supports the public pages and client-side demonstration interactions.

The cart, customer registration, contact form, and admin page in this starter are UI demonstrations using browser state/local storage. They do **not** securely create accounts, process payments, store orders centrally, send messages, or protect administrator data. Before production, connect a backend/API and database, implement secure authentication and role-based authorization, server-side validation, email delivery, payment provider integration, and privacy/security controls. Do not use browser-only checks as admin security.

## Main routes
- `/` Home
- `/products/` Product catalogue
- `/services/` Services
- `/news/` News and articles
- `/contact/` Contact form demonstration
- `/register/` Customer registration demonstration
- `/cart/` Shopping cart demonstration
- `/admin/` Admin dashboard mockup

## Branding
The logo/name, contact details, address, product catalogue, prices and imagery are sample content. Replace them with Agrovie's approved company information before launch.
