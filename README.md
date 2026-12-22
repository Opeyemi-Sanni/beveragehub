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
- After EmailJS accepts an order notification, the cart and its saved browser data are cleared. If sending fails, the cart is retained.
- Product category shortcuts on the homepage open `/shop` with that category selected.

For production hosting, configure the web server to rewrite unknown routes such as `/shop` to `index.html` so direct visits and refreshes work.

## Before publishing

Update the sample contact details and bank account details in `src/config/store.ts`, and replace the sample products, prices and images in `src/data/products.ts` with your actual inventory. Checkout sends an EmailJS notification, but order data and uploaded receipts are not persisted securely. Add a backend and secure file storage before accepting real orders or payment evidence.

## EmailJS order notifications

The checkout sends the order details and uploaded receipt image directly from the browser through EmailJS. To configure it:

1. Create an EmailJS email service and template, and set the template's recipient to the business email.
2. Use the HTML in `src/email-templates/new-order-notification.html` as the template content.
3. In the template's Attachments settings, add a **Variable Attachment** with parameter name `receipt_attachment`, filename `{{receipt_file_name}}`, and content type `{{receipt_content_type}}`.
4. Replace `YOUR_EMAILJS_SERVICE_ID`, `YOUR_EMAILJS_TEMPLATE_ID`, and `YOUR_EMAILJS_PUBLIC_KEY` in `src/config/store.ts` with the corresponding EmailJS values.

The EmailJS public key is intended for browser use, but it is visible to visitors. Restrict its allowed origins and configure appropriate usage limits in EmailJS. Never put a private key or Resend API key in the frontend.

## Expanded demo catalogue

The demo inventory now contains 44 named products across wine, champagne, whisky, cognac, vodka, gin, rum, tequila, liqueurs, aperitifs, beer/stout, soft drinks, malt drinks, energy drinks and juice. Product prices are illustrative placeholders and must be replaced with your actual selling prices and stock. Product packshots are linked from their respective image hosts; confirm usage rights and availability before production.
