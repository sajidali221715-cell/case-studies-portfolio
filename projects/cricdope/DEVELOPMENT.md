# Cricdope Development Guide

## Project Overview

Cricdope is a premium cricket analytics platform built with modern web technologies. This guide helps with ongoing development, backend integration, and deployment.

## Directory Structure Deep Dive

### `src/app` - Next.js App Router
Each folder represents a route in your application. The `page.tsx` file in each folder is the route handler.

#### Static Pages
- `page.tsx` - Homepage with hero, matches, predictions
- `live-matches/page.tsx` - Live match listings
- `predictions/page.tsx` - Prediction center
- `commentary/page.tsx` - Live commentary
- `shorts/page.tsx` - Shorts carousel
- `premium/page.tsx` - Premium plans
- `profile/page.tsx` - User dashboard
- `login/page.tsx` - Authentication
- `signup/page.tsx` - Registration

#### Dynamic Pages
- `match/[id]/page.tsx` - Individual match details
- `player/[id]/page.tsx` - Player profiles
- `news/[id]/page.tsx` - News articles

Dynamic routes use `[id]` in brackets. The `id` parameter is passed to the component via `params` prop.

### `src/components` - Reusable Components

#### Layout Components
- **Navbar.tsx** - Sticky top navigation bar
- **MobileBottomNav.tsx** - Mobile-exclusive bottom navigation
- **Sidebar.tsx** - Desktop-only sidebar with quick actions
- **Footer.tsx** - Site-wide footer
- **ContentShell.tsx** - Wrapper component that provides sidebar + responsive layout

#### UI Components (`ui/`)
- **button.tsx** - Button variants (primary, secondary, ghost)
- **card.tsx** - Glassmorphic card component
- **section-title.tsx** - Section headers with labels

#### Feature Cards (`cards/`)
- **MatchCard.tsx** - Match summary display
- **LiveScoreCard.tsx** - Compact live score card
- **NewsCard.tsx** - News story card
- **ShortsCard.tsx** - Short video/reel card
- **PremiumPlanCard.tsx** - Subscription plan card
- **PlayerStatsCard.tsx** - Player statistics display

#### Other Components
- **CommentaryTimeline.tsx** - Commentary event list

### `src/lib` - Utilities & Data

- **dummy-data.ts** - Mock data for all pages
  - Contains data types and interfaces
  - Mock match data, news, players, predictions
  - Helper functions to fetch data by ID
  - Easy to replace with API calls

## Styling & Design System

### Tailwind Configuration
Located in `tailwind.config.ts`. Currently uses:
- Dark mode as default
- Custom color palette based on fuchsia/violet/indigo
- Extended font families (Geist)

### Global Styles
In `src/app/globals.css`:
- CSS imports for Tailwind and Swiper
- Root CSS variables
- Dark mode theme
- Global animations and utilities

### Design Principles
1. **Glassmorphism** - Semi-transparent cards with backdrop blur
2. **Gradient Accents** - Fuchsia to violet to indigo
3. **Dark Purple Theme** - Professional, modern aesthetic
4. **Smooth Transitions** - Framer Motion animations
5. **Mobile-First** - Responsive from 320px upwards

## Component Development

### Creating a New Component

```typescript
// src/components/MyComponent.tsx
"use client";

import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface MyComponentProps {
  title: string;
  data: any[];
}

export function MyComponent({ title, data }: MyComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <Card className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        {/* Content */}
      </Card>
    </motion.div>
  );
}
```

### Component Best Practices
1. Use `"use client"` directive for interactive components
2. Accept props for flexibility
3. Use TypeScript interfaces for prop types
4. Apply Framer Motion for smooth entries
5. Use Tailwind utility classes
6. Ensure mobile responsiveness

## Backend Integration

### Current Setup
All data comes from `src/lib/dummy-data.ts`. To integrate a real backend:

### Step 1: Create API Route Handlers

```typescript
// src/app/api/matches/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  // Fetch from external API or database
  const response = await fetch('https://api.example.com/matches');
  const data = await response.json();
  return NextResponse.json(data);
}
```

### Step 2: Replace Dummy Data Calls

Before:
```typescript
import { liveMatches } from "@/lib/dummy-data";
```

After:
```typescript
const response = await fetch('/api/matches');
const liveMatches = await response.json();
```

### Step 3: Add Data Fetching Hook

```typescript
// src/lib/hooks/useMatches.ts
import { useEffect, useState } from 'react';

export function useMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/matches')
      .then(r => r.json())
      .then(data => {
        setMatches(data);
        setLoading(false);
      });
  }, []);

  return { matches, loading };
}
```

### Recommended Patterns

**For Data Fetching:**
- Use `next/server` for API routes
- Use `fetch()` with caching headers
- Consider **React Query** or **SWR** for client-side caching

**For State Management:**
- React hooks for local state
- **Zustand** for global state
- Context API for theme/user data

**For Authentication:**
- **NextAuth.js** for session management
- **Auth0** or **Firebase** for external auth
- JWT tokens for API authentication

## Database Integration

### Recommended Setup
1. **Database**: PostgreSQL (most reliable)
2. **ORM**: Prisma (great TypeScript support)
3. **Backend**: Node.js/Express or Fastify

### Example Prisma Schema
```prisma
// prisma/schema.prisma
model Match {
  id      String    @id @default(cuid())
  homeTeam String
  awayTeam String
  homeScore Int?
  awayScore Int?
  status  String    // "Live", "Upcoming", "Finished"
  venue   String
  createdAt DateTime @default(now())
}

model User {
  id String @id @default(cuid())
  email String @unique
  password String
  premiumPlan String?
  createdAt DateTime @default(now())
}
```

## Deployment

### Vercel (Recommended)
```bash
vercel login
vercel
```
Auto-deploys on git push.

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start"]
```

### Environment Variables
```bash
# .env.local (development)
NEXT_PUBLIC_API_URL=http://localhost:3000

# Production
NEXT_PUBLIC_API_URL=https://api.cricdope.com
DATABASE_URL=postgresql://user:pass@host/db
JWT_SECRET=your-secret-key
```

## Performance Optimization

### Image Optimization
Use `next/image`:
```typescript
import Image from 'next/image';

<Image
  src="/player.jpg"
  alt="Player name"
  width={200}
  height={300}
  priority // for LCP images
/>
```

### Code Splitting
Next.js automatically splits code at route boundaries.

### Caching
```typescript
// Cache for 1 hour
fetch('https://api.example.com/data', {
  next: { revalidate: 3600 }
})
```

## SEO Optimization

### Metadata
```typescript
// src/app/layout.tsx
export const metadata: Metadata = {
  title: "Cricdope | Cricket Analytics",
  description: "Premium cricket analytics platform",
  openGraph: {
    title: "Cricdope",
    description: "Cricket analytics reimagined",
    url: "https://cricdope.com",
    images: [{ url: "/og-image.jpg" }],
  },
};
```

### Dynamic Metadata
```typescript
// src/app/match/[id]/page.tsx
export async function generateMetadata({ params }) {
  const match = await getMatch(params.id);
  return {
    title: `${match.homeTeam} vs ${match.awayTeam}`,
  };
}
```

## Testing

### Setup Jest
```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

### Example Test
```typescript
// src/components/__tests__/button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('renders button text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

## Common Tasks

### Adding a New Page
1. Create folder in `src/app/`
2. Create `page.tsx` file
3. Import components
4. Use TypeScript for type safety

### Adding a New Component
1. Create file in `src/components/`
2. Export as named export
3. Use in pages with import

### Updating Dummy Data
Edit `src/lib/dummy-data.ts` and modify data objects or add new ones.

### Styling Components
Use Tailwind utility classes:
```tsx
<div className="rounded-3xl bg-white/5 p-6 text-slate-100">
  Content
</div>
```

## Troubleshooting

### Build Errors
1. Check TypeScript: `npx tsc --noEmit`
2. Clear `.next`: `rm -rf .next`
3. Reinstall deps: `rm -rf node_modules && npm install`

### Runtime Errors
- Check console for errors
- Use React DevTools
- Enable TypeScript strict mode

### Performance Issues
- Use Lighthouse: Chrome DevTools
- Check bundle size: `npm run build` output
- Profile with React Profiler

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Swiper](https://swiperjs.com/)

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
git add .
git commit -m "Add my feature"

# Push to GitHub
git push origin feature/my-feature

# Create Pull Request on GitHub
```

## Next Steps

1. **Backend Setup** - Create Node.js API
2. **Database** - Set up PostgreSQL with Prisma
3. **Authentication** - Implement NextAuth.js
4. **Real-time Updates** - Add WebSocket support
5. **Payment Integration** - Connect Stripe
6. **Email Service** - Add SendGrid for notifications
7. **Mobile App** - Build React Native version

Happy coding! 🚀
