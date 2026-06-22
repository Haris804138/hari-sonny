# Sonny Admin Dashboard

This repository contains merged code from both the current `Hari-dev` branch and the existing remote `Main` branch from `https://github.com/ShopOnlineNewYork/sonny-admin-dashboard.git`.

## Current app

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

### Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize fonts.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Remote branch notes

The remote branch also includes a project structure and task notes for the Sonny dashboard:

Sonny/
├── public/                  # Static assets (images, fonts, favicon)
├── src/
│   ├── app/                 # App Router (Routes & Pages)
│   │   ├── (auth)/          # Route Group: Login/Register (shared layout)
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (shop)/          # Route Group: Main shopping experience
│   │   │   ├── products/
│   │   │   │   ├── [slug]/  # Individual Product Page
│   │   │   │   └── page.tsx # Product Listing
│   │   │   └── cart/
│   │   ├── (checkout)/      # Route Group: Isolated checkout layout
│   │   │   └── checkout/
│   │   ├── api/             # Route Handlers (Webhooks, API proxies)
│   │   │   └── webhooks/
│   │   │       └── stripe/  # Stripe/Payment webhooks
│   │   ├── layout.tsx       # Root Layout (Providers, Navbar, Footer)
│   │   └── page.tsx         # Homepage
│   │
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Primitive components (Buttons, Inputs - typically Shadcn/UI)
│   │   ├── cart/            # Cart specific components (CartItem, CartSidebar)
│   │   ├── product/         # Product specific (ProductCard, Gallery)
│   │   ├── layout/          # Navbar, Footer, Sidebar
│   │   └── checkout/        # Payment forms, Address inputs
│   │
│   ├── lib/                 # Utilities and Logic
│   │   ├── constants.ts     # Config (Currency, API endpoints)
│   │   ├── utils.ts         # Helper functions (cn, formatPrice)
│   │   ├── stripe.ts        # Stripe initialization
│   │   └── fetchers/        # Typed fetch functions (getProducts, getCart)
│   │
│   ├── hooks/               # Custom React Hooks
│   │   ├── use-cart.ts      # Cart logic (Zustand/Context)
│   │   └── use-auth.ts
│   │
│   ├── types/               # TypeScript Interfaces/Types
│   │   └── index.ts         # Product, User, CartItem definitions
│   │
│   └── styles/              # Global styles (globals.css)
├── .env.local               # Environment variables (Stripe keys, DB URL)
├── next.config.js
└── package.json

### External Platform for Image / Core Task
1. Use Cloudinary for Images to optimize the image - Rugie
2. Project Structure Setup - Shruti
3. React API Setup - MD Alam

### Usage for Easy Flow
1. Use 'Context' for hooks in-place for Redux (For State Management)
2. TypeScript for main framework

### CORE Addition
1. under 'Hook' add 'use-wishlist.ts'

### Naming Conventions
1. Use small letters I.e: 'home.tsx'
2. with 2 words i.e: 'home-page.tsx'

### Options to Use for local Storage (TBD)
1. Zustand
2. IndexedDB

### CICD Pipeline
1. Git Action (After project is pushed) - Uche

### Notes
Dont Use:
`import { FC } from "react"; type ButtonProps = { label: string; }; const Button: FC<ButtonProps> = ({ label }) => { return <button>{label}</button>; }; export default Button;`  ❌

Use this:
`export default function Button() { return <button>Click me</button>; }` ✅

### Meeting
Meeting Continues Friday 22nd JAN 2026

