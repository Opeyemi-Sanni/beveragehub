# The Bottle Bureau storefront

A minimal premium drinks storefront built with Vue 3, TypeScript, Vite and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Project structure

- `src/views/StorefrontView.vue` — homepage, dedicated `/shop` collection page, shared cart drawer and checkout interface
- `src/data/products.ts` — 20 sample products, categories, prices and product images
- `src/config/store.ts` — business name, phone, WhatsApp, email and bank details
- `src/types/product.ts` — product and cart TypeScript types
- `src/utils/formatPrice.ts` — Nigerian naira formatting
- `public/images/The Bottle Bureau-hero.png` — homepage hero image

## Pages and cart behavior

- `/` — homepage with a preview of the first 8 drinks.
- `/shop` — dedicated full collection page with all available drinks and search.
- The cart drawer is shared between both pages. Cart contents are saved in browser `localStorage`, so they remain when navigating between Home and Shop or refreshing the same browser.
- Product category shortcuts on the homepage open `/shop` with that category selected.

For production hosting, configure the web server to rewrite unknown routes such as `/shop` to `index.html` so direct visits and refreshes work.

## Before publishing

Update the sample contact details and bank account details in `src/config/store.ts`, and replace the sample products, prices and images in `src/data/products.ts` with your actual inventory. The current checkout and receipt-upload screens are frontend demonstrations; connect a backend and secure file storage before accepting real orders or payment evidence.


## Expanded demo catalogue

The demo inventory now contains 44 named products across wine, champagne, whisky, cognac, vodka, gin, rum, tequila, liqueurs, aperitifs, beer/stout, soft drinks, malt drinks, energy drinks and juice. Product prices are illustrative placeholders and must be replaced with your actual selling prices and stock. Product packshots are linked from their respective image hosts; confirm usage rights and availability before production.
