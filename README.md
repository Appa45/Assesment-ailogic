# Product catalog and shopping cart

## Local setup

Use Node.js 24 and npm. From the repository root, run:

1. Install dependencies with `npm install --legacy-peer-deps`. This resolves the existing ESLint peer conflict and updates the lockfile for Redux Toolkit and React Redux.
2. Copy the blank `.env` file to `.env.local` if the latter does not exist. Set `ADMIN_EMAIL` to `admin@test.com` and `ADMIN_PASSWORD` to `admin123` for the assessment only.
3. Generate a signing secret with the command below. Paste its output after `SESSION_SECRET=` in `.env.local`. Keep this file private.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Run

Run `npm run dev` and open http://localhost:3000/login. Sign in with the configured credentials. Product photos load from Unsplash. For a production build run `npm run build` followed by `npm start`. Use HTTPS in production and replace the demo credentials.

## Implementation

- The login handler verifies credentials on the server and sets a signed, eight-hour HTTP-only cookie. Next.js 16 Proxy checks authentication before routing to /products or /login.
- The products page and GET /api/products share a typed static catalog. Search filters the visible products without changing the cart.
- A Redux Toolkit store is created per mounted products page. The cart resets on reload. Adding the same product increments its quantity. Decrease stops at one. Remove deletes one line and Clear cart removes all lines.
- The cart slice stores only items. A memoized selector sums quantities and multiplies each unit price by its quantity to calculate the INR total. Authentication stays server-side.

## Checks

Run `npm run lint`, `npx tsc --noEmit` and `node --test tests/cart.test.mjs`. For a manual check, add two Wireless Headphones and one Smart Watch. Expect three units and INR 8,997. Remove the watch, then clear the cart and verify both totals return to zero.
