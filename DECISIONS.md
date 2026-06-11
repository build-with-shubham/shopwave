# DECISIONS.md

## Architectural Decision: Context API vs Zustand/Redux

The biggest call I had to make was how to manage cart state globally. I had three real options:

**Option A — Context API + useReducer** (what I chose)  
**Option B — Zustand**  
**Option C — Redux Toolkit**

Redux Toolkit felt like overkill for a single slice of state with five actions. It adds boilerplate and a learning curve that isn't justified by the complexity here.

Zustand was tempting because it's lightweight, has built-in middleware for persistence, and avoids prop drilling without the re-render overhead Context can cause. For a real production app with many slices and performance-sensitive components, I'd probably reach for it.

I went with Context API + useReducer because the scope is small (one cart reducer, ~5 actions), it's zero-dependency, and it's the idiomatic React answer the spec calls out by name. The only real downside is that every component inside `CartProvider` re-renders when cart state changes — but since only `Navbar` and `CartDrawer` are subscribed, that's two components, not a performance concern.

If the app grew to include a wishlist, user preferences, filter state, and server cache, I'd move to Zustand or TanStack Query + Zustand without hesitation.

## What I Would Clean Up With More Time

**1. Real variant data**  
The biggest gap in the current build is that I'm generating variant data (colours, sizes, stock) deterministically from `product.id` because the Fake Store API has none. It works and is stable, but it's fake. With a real API I'd normalise this properly and move it into the data layer.

**2. Image handling**  
The API returns a single image per product. I'm reusing it four times for thumbnails, which satisfies the interaction spec but looks odd visually. I'd either swap in a product with real multi-image data, or add an unsplash integration keyed by category.

**3. Tests**  
I ran out of time to write the unit tests for the variant selector. The logic is pure (stockStatus is a pure function of a map and two strings), which makes it very testable with Vitest — I'd want at minimum: sold-out renders disabled CTA, low-stock shows correct label, quantity caps at 10, URL param survives a refresh. These are the tests most likely to catch regressions when the variants logic changes.

**4. Error boundaries**  
Right now a fetch failure surfaces a text error state. I'd add a proper React error boundary around the routing layer so unexpected JS errors don't leave the user with a blank screen.

**5. Accessibility audit**  
I used semantic HTML and ARIA labels throughout, but I haven't run a full axe or VoiceOver pass. The colour swatches in particular need careful testing — currently they rely on `aria-label` but a proper focus ring and keyboard navigation between swatches would need more thought.

**6. Bundle splitting**  
The current build bundles everything together (~253 kB gzipped ~80 kB). Adding `React.lazy` + `Suspense` on the detail page route would halve the initial load.
