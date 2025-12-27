# InvestorDeck - Investor-Only Landing Page

A premium, secure investor landing page built with Next.js 14, featuring server-side content gating, email capture with anti-spam measures, and a stunning dark theme design.

## Features

- **Server-Side Content Gating**: Content is truly gated on the server, not just hidden with CSS
- **Email Authentication**: Investors enter their email to unlock the full deck
- **Demo Mode**: Quick demo access button for testing
- **Anti-Spam Measures**: Honeypot fields and rate limiting
- **Secure Sessions**: HttpOnly cookies with signed tokens (7-day TTL)
- **Premium Design**: Netlify-inspired dark theme with subtle animations
- **Scroll-Snap Sections**: 11 investor deck sections with smooth navigation
- **Progress Indicator**: Side navigation dots showing current section
- **Responsive**: Works on all device sizes
- **Framer Motion**: Smooth reveal animations

## Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Database**: Prisma 5 + SQLite (easily upgradeable to PostgreSQL)
- **Session**: iron-session
- **Validation**: Zod

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd ProposalInvestor

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the page.

---

## How Authentication Works

1. **Locked State**: Visitors see the Hero section and blurred content for other sections
2. **Email Entry**: Investor clicks "Request Access" and enters their email
3. **Validation**: Email is validated with Zod, checked against rate limits and honeypot
4. **Storage**: Email is saved to SQLite database with IP hash and timestamp
5. **Session**: A signed HttpOnly cookie is set (7-day expiration)
6. **Unlocked State**: Full content becomes visible
7. **Logout**: Clears the session cookie

### Demo Mode

Click "Continue with Demo Access" to bypass email entry for testing.

---

## Environment Variables

```env
# Database connection (SQLite for demo)
DATABASE_URL="file:./dev.db"

# Session secret (minimum 32 characters)
# Generate with: openssl rand -base64 32
SESSION_SECRET="your-secret-key-here-min-32-chars-long"
```

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `DATABASE_URL` - Use a PostgreSQL connection string (see below)
   - `SESSION_SECRET` - Generate a secure 32+ character secret
4. Deploy

### Switching to PostgreSQL

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
   }
   ```

2. Update `prisma.config.ts` with your PostgreSQL URL

3. Run migrations:
   ```bash
   npx prisma migrate deploy
   ```

### Recommended PostgreSQL Providers

- [Neon](https://neon.tech) - Free tier available
- [Supabase](https://supabase.com) - Free tier available
- [PlanetScale](https://planetscale.com) - MySQL-compatible

---

## Customization

### Replace Logo

Edit `src/components/Logo.tsx` - replace the SVG with your white logo.

### Replace Copy

All sections use Lorem Ipsum placeholders. Edit files in `src/components/sections/`:
- `HeroSection.tsx` - Main headline and metrics
- `ProblemSection.tsx` - Problem statements
- `SolutionSection.tsx` - Solution features
- `HowItWorksSection.tsx` - Process steps
- `MarketSection.tsx` - TAM/SAM/SOM values
- `CompetitionSection.tsx` - Competitor comparison
- `EdgeSection.tsx` - Competitive advantages
- `BusinessModelSection.tsx` - Pricing and revenue
- `RoadmapSection.tsx` - Timeline and traction
- `AskSection.tsx` - Funding ask and use of funds
- `NextStepsSection.tsx` - Contact and CTA

### Replace Visuals

Each section contains inline SVG illustrations. Replace with your own:
- Custom SVGs
- Images in `/public` directory
- External image URLs

### Customize Colors

Edit `src/app/globals.css` for:
- Background gradients
- Accent colors
- Noise overlay intensity

---

## Rate Limiting

Current implementation uses in-memory rate limiting (5 requests per minute per IP).

### Upgrading to Redis

For production with multiple instances, use Upstash Redis:

1. Install: `npm install @upstash/ratelimit @upstash/redis`
2. Update `src/lib/rate-limit.ts`:

```typescript
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  analytics: true,
});

export async function checkRateLimit(identifier: string) {
  const { success, remaining, reset } = await ratelimit.limit(identifier);
  return { success, remaining, resetIn: reset - Date.now() };
}
```

3. Add environment variables:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

---

## Project Structure

```
src/
  app/
    actions/
      auth.ts          # Server actions for auth
    globals.css        # Global styles
    layout.tsx         # Root layout
    page.tsx           # Main page (server component)
    LandingContent.tsx # Content wrapper (client component)
  components/
    sections/          # All 11 deck sections
    ui/                # Reusable UI components
    Header.tsx         # Sticky header
    Footer.tsx         # Footer
    EmailModal.tsx     # Auth modal
    Logo.tsx           # Placeholder logo
    ProgressIndicator.tsx # Side navigation
    Section.tsx        # Section wrapper
  lib/
    auth.ts            # Auth utilities
    prisma.ts          # Prisma client
    rate-limit.ts      # Rate limiter
    session.ts         # Session config
    validators.ts      # Zod schemas
prisma/
  schema.prisma        # Database schema
  migrations/          # Migration files
```

---

## Security Considerations

- **HttpOnly Cookies**: Session cannot be accessed by JavaScript
- **Signed Tokens**: Sessions are cryptographically signed
- **Rate Limiting**: Prevents brute force attempts
- **Honeypot Fields**: Catches automated bots
- **Email Validation**: Strict validation with normalization
- **IP Hashing**: IPs are hashed before storage for privacy
- **Server-Side Gating**: Content is not sent to client when locked

---

## License

Private - For investor demonstration purposes only.
