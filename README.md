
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
|.  |.  └── order/ 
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
2. Typescript for main framework

### CORE Addition

1. under 'Hook' add 'use-wishlist.ts'

### Naming Conventions

1. Use small letters I.e: 'home.tsx'
2. with 2 words i.e: 'home-page.tsx'

### Options to Use for local Storeage (TBD)
1. Zustand
2. Index DB

### CICD Pipeline 

1. Git Action (After project is pushed) - Uche

### dlksldmksd;lsd
Dont Use:
i meant this rafce"import { FC } from "react"; type ButtonProps = { label: string; }; const Button: FC<ButtonProps> = ({ label }) => { return <button>{label}</button>; }; export default Button; "  ❌

Use this:
export default function Button() { return <button>Click me</button>; } ✅


### Meeting Continues Friday 22nd JAN 2026
