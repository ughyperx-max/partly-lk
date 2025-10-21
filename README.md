# 🚗 RCM Car Parts — Sri Lanka (Next.js 14 + Prisma + NextAuth)

A clean, working demo you can hand to your development team. Includes:

- Sign up / Sign in (Credentials) via NextAuth
- Ads listing on homepage
- Post Ad (consumes 1 token; Rs 500 per token; 30-day expiry)
- Seller Portal (view tokens & your ads)
- Pricing page + demo token purchase
- SQLite + Prisma models + realistic Sri Lankan demo ads
- Simple, clean UI without Tailwind to minimize setup errors

---

## 🔧 Requirements

- Node.js **v22.20.0**
- npm
- Visual Studio Code (or your preferred editor)

---

## 🚀 Setup (VS Code friendly)

1) Copy `.env.example` → `.env` and set a strong `NEXTAUTH_SECRET`.
```
cp .env.example .env
```

2) Install dependencies
```
npm install
```

3) Generate Prisma client + migrate
```
npm run prisma:generate
npm run db:push
```

4) Seed demo data (users, ads)
```
npm run db:seed
```

5) Start the dev server
```
npm run dev
```
Open http://localhost:3000

### Demo accounts
- `admin@local` / `password123`
- `seller@local` / `password123`
- `user@local` / `password123`

---

## 🧭 Key Pages

- `/` — Home (latest ads)
- `/auth/signin` — Sign in
- `/auth/signup` — Create account
- `/post-ad` — Post ad (requires 1 token)
- `/seller` — Seller portal (tokens + your ads)
- `/pricing` — Token pricing (Rs 500 per ad / 30 days)
- `/pricing/purchase` — Demo token purchase (+1 token)

---

## 🗺️ What to build next (for the team)

- Replace demo token purchase with real payment (e.g., Stripe/Mit).
- Image upload (Cloudinary/S3) instead of URLs.
- Search & filters (make, model, year, price range, location).
- Moderation & admin panel.
- Email login / password reset flows.
- Tailwind UI pass and design system.

---

## 🧪 Notes

- This demo avoids Tailwind to reduce moving parts; add it later if desired.
- Tokens are integer credits (`User.adCredits`). Posting an ad deducts 1 and sets `expiresAt = now + 30 days`.
- Ads with expired `expiresAt` can be auto-hidden in queries or via a daily cron.

Enjoy!
