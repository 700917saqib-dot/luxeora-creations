# Luxeora Creations website

A responsive black-and-gold storefront with a product catalogue, cart, WhatsApp order handoff, and owner-only product/order dashboard.

## Run locally
1. Install Node.js 18 or newer.
2. Copy `.env.example` to `.env`.
3. Set a strong, unique `ADMIN_PASSWORD` and a long random `SESSION_SECRET`.
4. Run `npm install`.
5. Run `npm start`.
6. Open `http://localhost:3000` for the store and `http://localhost:3000/admin` for owner login.

Default owner username is `areeba`; change it in `.env` if desired. Do not share the admin password.

## Before publishing
- Deploy to a host that supports Node.js and persistent disk storage (SQLite and product uploads need persistence), or migrate the database/uploads to managed services.
- Enable HTTPS. Set `NODE_ENV=production` and a strong `SESSION_SECRET`.
- Set the two WhatsApp numbers in international format without `+`.
- Configure Razorpay only with the merchant's own verified account keys. Keep `RAZORPAY_KEY_SECRET` server-side; never put it in browser code.
- The current checkout creates an order record and prepares a WhatsApp message. Razorpay checkout is deliberately not presented as completed/paid: production payment capture, signature verification, webhook handling, refunds and tax/shipping rules must be completed and tested with the merchant account before accepting live payments.
- Review privacy policy, terms, shipping/returns, customer consent and applicable business requirements before launch.

## Included
- Editable products: name, category, description, price and image
- Owner-only login and dashboard
- Order status and payment status management
- WhatsApp order handoff to both listed business numbers (first number is the default order handoff)
- Sample products to replace from the admin panel
