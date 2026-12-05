# Pixeltech

**Pixeltech** is a modern, responsive storefront web application for certified refurbished electronics and tech devices, built with React, TypeScript, Vite, and Tailwind CSS.

## Live Demo

- **Live Site:** [https://pixeltech-hazel.vercel.app/](https://pixeltech-hazel.vercel.app/)
- **Repository:** [https://github.com/rajib-hossen-360/pixeltech](https://github.com/rajib-hossen-360/pixeltech)

---

## Key Features

- **Curated Refurbished Catalog (`21` Products):** Browse smartphones, laptops, tablets, gaming consoles, smartwatches, audio gear, home appliances, cameras, and accessories with category tabs and brand filters.
- **Live Search & Sorting:** Instant search suggestions across device names, brands, categories, and chips, paired with sorting by popularity, price, and savings percentage, plus quick filters for price drops and best sellers.
- **Interactive Product Configurator:** Configure cosmetic condition grades (`Fair`, `Good`, `Excellent`, `Premium`), storage/edition variants, color finishes, and an optional new-battery upgrade with real-time price and savings updates.
- **Side-by-Side Device Comparison:** Compare up to `3` devices simultaneously across pricing, customer ratings, processor specs, display/audio details, and warranty coverage.
- **Slide-Over Cart & Demo Checkout:** Manage item quantities, apply promotional codes (`BACK10`, `EARLY10`, `HELLO15`), review itemized totals, and complete a multi-step demonstration checkout.
- **Trade-In Value Estimator:** Calculate instant estimated trade-in quotes across smartphones, laptops, tablets, and gaming consoles based on functional status and cosmetic condition.
- **Favorites, Help Center & Editorial Content:** Save favorite products, preview a demo account sign-in flow, browse FAQs in the Help Center, and explore customer reviews and circular-tech articles.
- **Accessible Dialogs & Responsive Layout:** Native `<dialog>` modals and drawers managed via a reusable hook (`useModalDialog`) with keyboard, backdrop light-dismiss, and mobile navigation support.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 (`react`, `react-dom`) |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS, PostCSS, and custom CSS design tokens (`src/index.css`) |
| Icons | Lucide React (`lucide-react`) |
| Typography | DM Sans & Plus Jakarta Sans |
| Linting & Type Checking | ESLint, TypeScript ESLint, `tsc` |

---

## Project Structure

```text
pixeltech/
├── index.html                  # Document entry, Google Fonts, and Pixeltech SVG favicon
├── package.json                # Project dependencies and npm scripts
├── tailwind.config.js          # Tailwind CSS configuration
├── vite.config.ts              # Vite configuration with @/ path alias
├── public/
│   ├── editorial/              # Editorial feature images
│   └── products/               # Product catalog images
└── src/
    ├── App.tsx                 # Main application state and modal/drawer orchestration
    ├── index.css               # Global styles, theme variables, and responsive layout rules
    ├── main.tsx                # React DOM root mount
    ├── data/
    │   └── catalog.ts          # Product catalog, categories, FAQs, reviews, and trade-in models
    ├── utils/
    │   └── useModalDialog.ts   # Native <dialog> state and light-dismiss hook
    └── components/
        ├── BrandMark.tsx       # Pixeltech logo mark and wordmark
        ├── Header.tsx          # Flash banner, search bar, navigation, and utility actions
        ├── HeroSection.tsx     # Primary hero banner and visual mosaic
        ├── CategoryStrip.tsx   # Most-wanted category quick selector
        ├── TopPartnerBanners.tsx
        ├── CatalogSection.tsx  # Filterable product grid and sorting controls
        ├── ProductCard.tsx     # Individual catalog card with quick-add, compare, and favorite actions
        ├── ProductModal.tsx    # Interactive device configurator modal
        ├── CartDrawer.tsx      # Slide-over shopping cart and demo checkout
        ├── CompareModal.tsx    # Side-by-side specification comparison table
        ├── TradeInModal.tsx    # Device trade-in value estimator
        ├── PromoEditorialSections.tsx
        ├── InfoDrawers.tsx     # Help Center, Account, Editorial Article, and Mobile Nav dialogs
        ├── ProductMedia.tsx    # Product image renderer with SVG artwork fallback
        ├── DeviceArt.tsx       # Vector device fallback illustrations
        └── Footer.tsx          # Newsletter signup, sitemap links, and certifications
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm (or pnpm)

### Installation & Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/rajib-hossen-360/pixeltech.git
   cd pixeltech
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit -p tsconfig.app.json`) |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Scope & Demo Notice

This project is a frontend e-commerce demonstration. Cart items, saved favorites, demo sign-in, trade-in quotes, newsletter subscriptions, and order confirmations run entirely in client-side React state without backend persistence or payment processing, and all contact/address placeholders use dummy sample values.
