# Product catalog and shopping cart

## Local setup

Use Node.js 24 and npm. Open a terminal in the folder containing `package.json`. The catalog uses static data, so no database is required.

1. Run `npm ci --legacy-peer-deps` to install the locked dependencies.
2. If `.env.local` does not exist, copy the included `.env` template with `Copy-Item .env .env.local` in PowerShell or `cp .env .env.local` on macOS and Linux.
3. In `.env.local`, set `ADMIN_EMAIL=admin@test.com` and `ADMIN_PASSWORD=admin123` for the assessment.
4. Generate a signing secret with the command below. Paste its output after `SESSION_SECRET=` in `.env.local`. Keep the tracked `.env` template blank and never commit `.env.local`.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Run

1. Start the development server with `npm run dev`. Restart it after changing environment variables.
2. Open [the login page](http://localhost:3000/login) and sign in with the credentials configured above.
3. Search the catalog, add products and adjust quantities. Product photos load from Unsplash.
4. Select **Logout** to clear the session cookie and return to the login page.

For a production build, run `npm run build` followed by `npm start`. Use HTTPS in production and replace the demo credentials.

## Implementation

- The login handler verifies credentials on the server and sets a signed, eight-hour HTTP-only cookie. Next.js 16 Proxy checks authentication before routing to /products or /login.
- The products page and GET /api/products share a typed static catalog. Search filters the visible products without changing the cart.
- A Redux Toolkit store is created per mounted products page. The cart resets on reload. Adding the same product increments its quantity. Decrease stops at one. Remove deletes one line and Clear cart removes all lines.
- The cart slice stores only items. A memoized selector sums quantities and multiplies each unit price by its quantity to calculate the INR total. Authentication stays server-side.

## Checks

Run `npm run lint`, `npx tsc --noEmit` and `node --test tests/cart.test.mjs`. For a manual check, add two Wireless Headphones and one Smart Watch. Expect three units and INR 8,997. Remove the watch, then clear the cart and verify both totals return to zero.
