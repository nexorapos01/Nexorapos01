# Nexora Core 3.0 — Frontend Demo

A frontend-only Next.js / React / TypeScript business management and POS prototype.

## Run locally (Termux / Linux / macOS / Windows)

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Core 3.0 updates

- Settings now has distinct screens for Business Profile, Personal Profile, Branding & Logo, Preferences, POS & Tax, Payment Methods, Delivery, Receipt, Inventory, Notifications, and Appearance.
- Business name and uploaded logo update the workspace branding and demo receipt.
- POS tax rate and delivery fee settings feed into the current POS session.
- Checkout separates order fulfilment (Dine-in / Takeaway / Delivery) from payment tender.
- Cash on Delivery is available as a payment option for delivery orders; no real payment is processed.
- Delivery orders capture address, phone, delivery fee, and demo rider selection.
- Landing page includes Core, Plus, and Scale plan concepts. Plan selection is informational only; no billing or payment gateway is connected.

## Offline-first and mobile updates

- Added a web app manifest and service worker for an installable app-shell experience.
- The app shell and visited Next.js static assets are cached for repeat/offline loading after the first successful online visit.
- Demo business profile, products, current cart, order type, delivery details, customers, held orders, and pending-sale counters are persisted in browser local storage on the current device.
- The Online/Offline indicator follows the browser network state.
- Added a Sync & Offline settings panel showing local availability, pending demo sales, and cloud connection status.
- Mobile layout refinements improve touch targets, modal sizing, POS stacking, horizontal overflow, and safe-area spacing.

## Important production boundary

This is still a frontend-only prototype. Offline local persistence is implemented, but real cloud synchronization is NOT connected. Automatic cross-device sync requires a backend/cloud database, authenticated workspace identity, a sync API, conflict handling, and secure server-side validation. The Sync & Offline panel intentionally reports "Cloud not connected" rather than pretending data has uploaded. Local storage is device/browser-specific and should not be treated as a production database. No real payments, authentication, or subscription billing are connected.

## Cash change and barcode labels (Core 3.2 update)
- POS cash tender now displays both change to return and remaining amount due in PKR.
- Product records receive an EAN-13 barcode when one is not supplied; a scanned unknown SKU can still be used to create the product.
- New **Barcode & Stickers** workspace lets the user select a product, preview its product label, choose copy count, and print labels through the browser print dialog.
- Scanning the printed EAN-13 value resolves to the saved product record in this local demo.
- This remains a frontend/local-storage prototype. It does not connect to cloud inventory, payments, or a specific printer driver.
