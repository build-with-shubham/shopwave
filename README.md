# Shopwave

A mini e-commerce app built with React 18, Vite, and SCSS modules.



## Setup

# Requires Node 18+
cd shopwave
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build
npm run preview    # preview the production build locally
```

## Stack

- **React 18** with hooks — functional components only
- **React Router v6** for client-side routing
- **Sass / SCSS modules** for component-scoped styles
- **Context API** (CartContext) for global cart state
- **localStorage** for cart persistence across page refreshes
- **Fake Store API** (`fakestoreapi.com`) for all product data
- **Vite** as the build tool

## Features

### Product Listing (/)
- Responsive grid (4 -> 3 -> 2 -> 1 columns)
- Category filter tabs
- Quick Add to Cart on each card (mock async with random failure)
- Sale price display when rating >= 4.5

### Product Detail (/product/:id)
- Sticky image column with thumbnail row (horizontal scroll on mobile)
- Colour swatches + size buttons with sold-out / low-stock states
- Selected variant reflected in the URL (?color=Onyx&size=M) for deep-linking
- Quantity picker, disabled when variant is sold out
- Mock async add-to-cart with loading state and simulated 20% failure rate

### Cart Drawer
- Slides in from the right
- Change quantity or remove items inline
- Subtotal, shipping, and grand total summary
- Free shipping threshold ($75)
- Full localStorage persistence

### Responsive
- Desktop: two-column product detail, 4-column grid
- Mobile (<=767px): single column, thumbnails scroll horizontally

## Design Decisions

See DECISIONS.md for architectural choices and trade-offs.

## Known Trade-offs

- Fake Store API returns one image per product; thumbnails re-use the same image to satisfy the spec UX.
- Variant data is derived deterministically from product.id so URL deep-linking is stable across refreshes.
- No authentication or checkout flow — scoped out per spec.
