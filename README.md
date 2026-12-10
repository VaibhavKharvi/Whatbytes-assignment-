# WhatBytes Store — Frontend Assignment

A responsive e-commerce product catalog and shopping cart web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

## Live Deployment

- **Live URL:** _Add your Vercel deployment URL here after running `vercel --prod` (e.g. `https://whatbytes-store.vercel.app`)_
- **Repository:** https://github.com/VaibhavKharvi/Whatbytes-assignment-

## Features Implemented

### 1. Home Page (`/`) — Product Listing
- **Header:** Brand logo on the left, live search bar in the center (`Search for products...`), shopping cart button with live item-count badge, and user profile icon on the right.
- **Sidebar Filters (Left):**
  - **Category filter** (`All`, `Electronics`, `Clothing`, `Home`)
  - **Interactive dual-thumb Price Range Slider** (`$0` – `$1000`)
  - **Brand filter** (`All`, `Apple`, `Sony`, `Nike`, `Urban`) and quick max price selector
- **Responsive Product Grid (Right):**
  - 3 columns on desktop (`lg`), 2 columns on tablet (`sm`), and 1 column on mobile
  - Product cards displaying studio product image, title, price, star rating, and quick **Add to Cart** button with confirmation state
  - Featured wide horizontal product card (`Smartphone`) matching the reference layout
  - Empty state UI with **Reset Filters** action when no products match active filters/search
- **Footer:** Category quick links, copyright info, About/Contact links, and social media icons.

### 2. Product Detail Page (`/product/[id]`)
- Dynamic App Router route with static pre-rendering (`generateStaticParams`) and SEO metadata (`generateMetadata`)
- **Image Section (Left):** Multi-view interactive image carousel with thumbnail switcher
- **Details Section (Right):** Product title, category & brand badges, rating stars, price, description, key specifications, quantity selector (`-` / `+`), **Add to Cart** button, and customer reviews section
- **Related Products:** Cross-links to other products in the same category

### 3. Shopping Cart Page (`/cart`)
- Client-side cart state powered by React Context (`src/context/CartContext.tsx`) with `localStorage` persistence (`whatbytes_cart_v1`) and cross-tab sync
- List of cart items with quantity update controls (`-` / `+`), item removal, and **Clear Cart**
- Order summary panel (subtotal, free shipping, 8% estimated tax, total) and checkout confirmation state

### 4. URL-Based State & Filtering
- Filters and search queries synchronize bidirectionally with URL query parameters, e.g.:
  - `/?category=electronics&price=0-500`
  - `/?category=clothing&brand=nike&q=shoes`

## Tech Stack
- **Framework:** Next.js 16.5.1 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react` + inline SVG social icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint and production build
npm run lint
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
