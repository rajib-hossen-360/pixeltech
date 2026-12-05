# Project memory

## Product intent & audience

- Evolving toward a 100% Back Market clone (per latest user request), with real product data, category filtering, and shopping flows — moving beyond the earlier 70/30 fidelity.
- ReLoop branding retained as the storefront's own identity.
- Target: shoppers browsing/buying refurbished tech (phones, laptops, gaming, etc.).
- Implemented flows: search, category filtering, product details modal, add-to-bag, cart drawer, wishlist, promo sections, demo checkout.
- Homepage mirrors Back Market structure: "Shop most wanted", phone/gaming promos, recommended products, brand strip, promise cards, editorial section, customer reviews.

## Brand personality & voice

- ReLoop: clean, trustworthy, sustainability-adjacent refurbished-tech brand.
- Tone like Back Market: playful, consumer-friendly, value-driven.

## Visual design & UX direction

- Lime accent hero banner (Back Market-inspired palette), clean light storefront.
- Sections: hero, category nav, product grid, promos, trust/promise cards, guides/editorial, reviews, footer.
- Overlays: product details modal + shopping bag drawer.
- Fully responsive with dedicated mobile layout.
- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias.

## Decisions, constraints & rationale

- User pushed from 70/30 clone to full (100%) Back Market replica; ReLoop branding kept to avoid exact copying.
- No extra UI/icon packages beyond template defaults; lucide-react used for logos.
- 8-product static catalog; checkout is a demo flow (no real payment/order processing).
- File-end formatting mismatch caused a failed edit once; edits re-applied after reviewing the file tail.
- Build, type-check, and lint pass; unused icon imports removed during verification.

## Open questions & assumptions

- Cart/wishlist are client-side state only; no persistence or backend confirmed.
- Checkout is demo-only; real payment/auth out of scope so far.
- Product data source (mock vs. real) undecided; product detail pages as routes not yet built (modal only).