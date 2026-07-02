# Invex - Invoice Financing Platform on Stellar

A complete, production-ready fintech platform for African SMEs to tokenize unpaid invoices and access instant working capital through the Stellar blockchain.

## Overview

**Invex** (Your invoices. Instant capital.) is a decentralized invoice financing platform that solves the cash flow crisis for African businesses. SMEs upload unpaid invoices, which are tokenized and sold to global investors on the marketplace. Businesses get funded in minutes instead of waiting 60–120 days.

### Key Stats
- **$331B** SME Financing Gap in Africa
- **60–120 Days** Average Invoice Wait
- **<5 Seconds** Settlement on Stellar

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS v4, Framer Motion
- **Backend**: Next.js Server Actions, Better Auth for authentication
- **Database**: Neon Postgres with Drizzle ORM
- **Blockchain**: Stellar Network (smart contract integration placeholder)
- **UI**: Custom Invex design system with dark-only mode

## Project Structure

```
app/
├── page.tsx              # Main app shell (landing + dashboard)
├── layout.tsx            # Root layout with Invex branding
├── globals.css           # Design tokens and animations
├── sign-in/page.tsx      # Authentication
├── sign-up/page.tsx      # User registration
└── api/auth/[...all]/    # Better Auth handler

components/
├── landing-page.tsx      # Hero, How It Works, Problem, Testimonials, CTA
├── dashboard.tsx         # SME dashboard with stats and invoice table
├── marketplace.tsx       # Investor marketplace with listing cards
├── upload-wizard.tsx     # 3-step invoice tokenization flow
├── invoice-card.tsx      # Animated 3D flip card (hero element)
├── nav-bar.tsx          # Responsive navigation
├── status-badge.tsx     # Invoice status indicators
├── stat-card.tsx        # Dashboard stat displays
└── ui/                   # Shadcn UI components

lib/
├── auth.ts              # Better Auth configuration
├── auth-client.ts       # Client-side auth utilities
├── db/
│   ├── index.ts         # Drizzle client + Neon connection
│   └── schema.ts        # Database schema (Better Auth + Invex tables)
└── utils.ts             # Tailwind cn() utility

```

## Database Schema

### Better Auth Tables (Auto-managed)
- `user` - User accounts
- `session` - Session management
- `account` - OAuth providers
- `verification` - Email verification

### Invex App Tables
- `invoices` - User invoices with tokenization settings
- `marketplace_listings` - Live invoice tokens on marketplace
- `investments` - Investor purchases of invoice tokens
- `transactions` - Financial transaction history

## Features

### Landing Page
- **Hero Section** with 3D animated invoice card flip animation
- **Stats Pills** showing market opportunity
- **How It Works** - 3-step visualization with icons
- **Problem Section** - Data-heavy stats on African SME financing gap
- **Who It's For** - Three personas (SME, Supplier, Investor)
- **Testimonials** - Mock customer quotes
- **CTA Section** - Gradient banner with dual CTAs
- **Footer** - Links, Stellar branding

### SME Dashboard
- **Quick Stats** - Total invoices, funded amount, pending, avg days to fund
- **Active Invoices Table** - Sortable, with mock data:
  - Invoice ID (monospace)
  - Client name
  - Amount in KES & XLM
  - Status badges (Funded ✓, Pending, Under Review, Overdue ⚠)
  - Created date
  - View action
- **Recent Transactions** - Payment history with color-coded amounts
- **Upload Invoice Card** - Quick link to tokenize a new invoice

### Investor Marketplace
- **Marketplace Stats** - Total volume, active listings, avg return, avg duration
- **Filters** - Country, Sector dropdowns + search
- **Listing Cards** (grid, 3 columns):
  - Business name & country flag
  - Face value & discounted price (green highlight)
  - Expected return + duration
  - Progress bar with funded %
  - "Invest Now" button (disabled when fully funded)
- **6 Mock Listings** across Kenya, Nigeria, Ghana, Uganda, Tanzania

### Upload Invoice Wizard
- **Step 1** - Invoice details (business, number, client, amount, dates, description, PDF upload)
- **Step 2** - Tokenization settings (discount rate slider, min funding, deadline, allow partial)
- **Step 3** - Review & submit with terms checkbox
- **Success State** - Animated checkmark, confirmation message, marketplace CTA

### Auth Pages
- **Sign In** - Email + password
- **Sign Up** - Registration with Better Auth

## Design System

### Colors
- **Background Primary**: `#0a0f1e` (deep navy)
- **Surface**: `#111827` (dark slate)
- **Surface Elevated**: `#1a2235` (lighter slate for cards)
- **Accent Primary**: `#00c896` (electric emerald — Stellar green)
- **Accent Secondary**: `#f5a623` (warm amber)
- **Text Primary**: `#f0f4ff` (cool off-white)
- **Text Secondary**: `#8a9bb5` (muted blue-grey)
- **Border**: `#1e2d45`
- **Danger**: `#ff5c5c`

### Typography
- **Display**: Syne (geometric, modern headings)
- **Body**: Inter (neutral, readable)
- **Monospace**: JetBrains Mono (data, invoice IDs, XLM amounts)

### Animations
- **Hero Gradient** - Slow-moving animated background
- **Invoice Card Flip** - 3D CSS transform (auto-play every 6s)
- **Card Hover Glow** - Subtle box-shadow with emerald tint
- **Checkmark Bounce** - Success state animation
- **Fade & Slide** - Page transitions

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- Neon database connected
- BETTER_AUTH_SECRET environment variable set

### Installation

```bash
# Clone the project
cd /vercel/share/v0-project

# Install dependencies
pnpm install

# Set up environment variables
# Add to .env.local:
# BETTER_AUTH_SECRET=<generated-secret>
# DATABASE_URL=<neon-connection-string>

# Run dev server
pnpm dev

# Navigate to http://localhost:3000
```

### Build for Production

```bash
pnpm next build
pnpm next start
```

## Authentication

- **Provider**: Better Auth (email + password)
- **Session Management**: JWT + HTTP-only cookies
- **Database**: Neon Postgres
- **Protected Routes**: All dashboard tabs require login

## API Routes

- `GET/POST /api/auth/[...all]` - Better Auth handler
- Server actions for invoice creation, marketplace queries, investments (to be implemented)

## Mock Data

All data is currently mock/static:
- **Dashboard**: 5 sample invoices, 5 transactions
- **Marketplace**: 6 invoice listings across 5 African countries
- **Upload Wizard**: 3-step form with validation UX (no backend submission yet)

## Responsive Design

- **Mobile-first** approach with Tailwind breakpoints
- **Desktop**: Full sidebar nav, multi-column grids
- **Tablet**: Adapted layouts, collapsible nav
- **Mobile**: Hamburger menu, single-column cards

## Performance

- **Build**: Turbopack (Next.js 16 default)
- **Rendering**: Server components + client islands
- **CSS**: Tailwind v4 with JIT
- **Animations**: Framer Motion (GPU-accelerated)
- **Production**: Optimized builds with code splitting

## Future Enhancements

- [ ] Stellar blockchain integration (invoice token smart contracts)
- [ ] Real payment processing (investor funding flow)
- [ ] KYC/AML compliance for investors
- [ ] Email notifications (Resend/SendGrid)
- [ ] Admin dashboard for invoice verification
- [ ] Investor portfolio tracking
- [ ] Mobile app (React Native)
- [ ] Multi-currency support (NGN, GHS, UGX, TZS, USD)
- [ ] Real invoice PDF parsing and validation
- [ ] Credit scoring for SMEs
- [ ] Investor returns tracking and withdrawal

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

All rights reserved © 2025 Invex. Made for African Business.

## Support

For issues or inquiries, contact: support@invex.io

---

**Built with ❤️ on Stellar Network** — Fintech for Africa
