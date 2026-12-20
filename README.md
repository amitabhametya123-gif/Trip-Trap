# TripTrap

**Collaborative Group Travel Super-App** built with Next.js 14, Prisma, SQLite, and Tailwind CSS.

Plan trips together using shareable group codes, manage bookings, build day-by-day itineraries with voting, organize trip photos in a shared vault, chat with your group, and split/settle expenses (including UPI details).

---

## Features

- **Group Trip Workspaces** — Create trips or join existing ones with a unique group code (`/trip/join`, `/trip/[code]`).
- **Day-by-Day Itinerary Planner & Voting** — Organize stops across morning, afternoon, and evening time slots with categories, estimated costs, lock states, and group upvoting/downvoting (`/trip/[code]/itinerary`).
- **Bookings Hub** — Track flight, train, and hotel bookings with reference numbers, passenger counts, and e-ticket view (`/trip/[code]/booking`).
- **Expense Splitting & Settlement** — Log group expenses, split costs across members, track paid/pending status, simplify debts, and settle via UPI modal (`/trip/[code]/expenses`).
- **Shared Photo Vault** — Upload and browse trip media organized by day with location/EXIF metadata fields (`/trip/[code]/vault`).
- **Group Chat** — Real-time-style trip message feed with system updates (`/trip/[code]/chat`).
- **Email OTP Verification** — 6-digit HMAC-hashed email OTP flow (`/verify-email`) with rate limiting, cooldowns, and support for **Gmail SMTP**, **Resend API**, or local dev preview fallback.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS, Framer Motion, Lucide React
- **Database & ORM:** SQLite with Prisma 5
- **Email & Utilities:** Nodemailer (SMTP) / Resend API, Canvas Confetti, Socket.IO

---

## Project Structure

```text
prisma/
  schema.prisma        # SQLite schema (User, EmailOtp, Trip, Itinerary, Booking, Expense, Media, Message)
  seed.ts              # Sample seed data (includes demo trip GOA789)
src/
  app/
    api/
      auth/            # login, captcha, otp/send, otp/verify
      bookings/        # bookings endpoint
      trips/           # CRUD + [code] bookings, chat, expenses, itinerary, vault
    trip/
      join/            # Join a trip by group code
      [code]/          # Overview, booking, chat, expenses, itinerary, vault
    verify-email/      # Email OTP verification page
  components/
    auth/              # LoginModal, EmailOtpFlow
    common/            # Navbar, Footer
    landing/           # HeroSection, FeaturesSection, GroupCodeModal
    travel/            # BookingEngine, ExpenseSettler, ItineraryPlanner, PhotoVaultGallery, etc.
  lib/
    auth-utils.ts      # Auth helpers
    code-generator.ts  # Trip group code generator
    debt-simplifier.ts # Expense settlement calculation
    otp-service.ts     # OTP hashing, rate limiting, SMTP/Resend delivery
    prisma.ts          # Prisma client singleton
```

---

## Getting Started

### 1. Prerequisites

- Node.js 18+ and npm

### 2. Install Dependencies

```bash
npm install
```

*(Running `npm install` also triggers `prisma generate` via `postinstall`.)*

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Option 1: Gmail SMTP (Recommended for real OTP emails)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="465"
SMTP_USER="your-gmail@gmail.com"
SMTP_APP_PASSWORD="your-16-char-app-password"

# Option 2: Resend API (https://resend.com/api-keys)
RESEND_API_KEY="re_your_api_key_here"
OTP_FROM_EMAIL="TripTrap <onboarding@resend.dev>"

# Optional: Custom secret for HMAC OTP hashing
# OTP_SECRET="your-random-secret"
```

> **Note:** In development (`NODE_ENV !== "production"`), if neither Gmail SMTP nor Resend is configured, OTP codes are printed to the server console and returned via dev preview fallback.

### 4. Set Up the Database

Push the Prisma schema to SQLite and optionally seed the demo trip:

```bash
npx prisma db push
npx tsx prisma/seed.ts
```

The seed script creates a sample trip (**Goa Monsoon Odyssey**) accessible with group code **`GOA789`**.

### 5. Run the Development Server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

---

## Security Notes

- Never commit `.env` or `prisma/dev.db` (both are listed in `.gitignore`).
- In production, configure `OTP_SECRET` and either Gmail SMTP or Resend credentials.
