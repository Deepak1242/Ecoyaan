# Ecoyaan Checkout Flow

Built as part of the Ecoyaan frontend assignment. It's a multi-step checkout flow — cart → shipping → payment → confirmation.

## Running locally

```bash
npm install
npm run dev
```

Opens on [http://localhost:3000](http://localhost:3000)

## What I used

- **Next.js 16** with App Router
- **Tailwind CSS**
- **React Context API** for shared state
- **Next.js API routes** as the mock backend

## Architectural choices

**SSR** — The cart page (`/cart`) is a Server Component. It reads the mock cart data on the server and passes it down to the client component that handles interactivity. The same data is also available via `GET /api/cart` as a proper route handler. I kept the data in a shared `lib/cartData.js` so both the Server Component and the API route use the same source without any duplication.

**State** — `CheckoutContext` wraps the whole app and holds the cart items and shipping address. This keeps the data alive as the user moves between steps without any prop drilling. The context also exposes a derived `cartCount` which drives the cart badge in the navbar.

**Form validation** — Done in plain JS, no library. Required fields, email regex, 10-digit phone number, and 6-digit PIN code. Errors show inline and clear as soon as the user starts correcting the field.

I also added a small shop page (`/shop`) so there's a natural starting point to browse and add products before going through checkout. It wasn't in the spec but it makes the flow feel complete.

## Pages

```
/shop           product listing
/cart           order summary
/checkout       shipping address form
/payment        review + pay
/order-success  confirmation
```
