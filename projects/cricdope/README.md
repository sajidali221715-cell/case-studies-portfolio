# 🏏 Cricdope - Premium Cricket Analytics Platform

A fully responsive, modern cricket analytics website built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Shadcn UI**, and **Framer Motion**.

## ✨ Features

### Core Features
- **Live Match Tracking** - Real-time scorecards and match updates
- **Advanced Predictions** - Smart forecasts with confidence metrics
- **Match Commentary** - Play-by-play updates with analytics context
- **Short Reels** - Highlight clips and quick cricket analytics
- **Trending News** - Latest cricket headlines and expert insights
- **Player Profiles** - Comprehensive player statistics and ratings
- **Premium Subscription** - Exclusive content and advanced analytics
- **Dark Mode** - Professional dark purple + red gradient UI
- **Responsive Design** - Mobile-first with desktop optimizations

### UI/UX Features
- **Glassmorphism Cards** - Frosted glass effect with transparency
- **Smooth Animations** - Framer Motion transitions and effects
- **Sticky Navigation** - Fixed navbar with mobile bottom nav
- **Responsive Grids** - Adapts from mobile 1-col to desktop 3-col layouts
- **Interactive Hover Effects** - Engaging component interactions

## 📁 Project Structure

```
src/
├── app/                          # App Router pages
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── live-matches/page.tsx     # Live matches page
│   ├── match/[id]/page.tsx       # Match details
│   ├── predictions/page.tsx      # Predictions center
│   ├── commentary/page.tsx       # Commentary
│   ├── shorts/page.tsx           # Shorts carousel
│   ├── player/[id]/page.tsx      # Player profile
│   ├── premium/page.tsx          # Premium plans
│   ├── news/[id]/page.tsx        # News detail
│   ├── profile/page.tsx          # User profile
│   ├── login/page.tsx            # Login
│   └── signup/page.tsx           # Signup
├── components/                   # React components
│   ├── Navbar.tsx                # Navigation
│   ├── MobileBottomNav.tsx       # Mobile nav
│   ├── Sidebar.tsx               # Desktop sidebar
│   ├── Footer.tsx                # Footer
│   ├── ContentShell.tsx          # Layout wrapper
│   ├── CommentaryTimeline.tsx    # Commentary display
│   ├── ui/                       # UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── section-title.tsx
│   └── cards/                    # Feature cards
│       ├── MatchCard.tsx
│       ├── LiveScoreCard.tsx
│       ├── NewsCard.tsx
│       ├── ShortsCard.tsx
│       ├── PremiumPlanCard.tsx
│       └── PlayerStatsCard.tsx
└── lib/
    └── dummy-data.ts            # Mock data
```

## 🛠️ Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| Next.js | 16.2.6 | React framework |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4 | Styling |
| Framer Motion | ^11 | Animations |
| Swiper | ^10 | Sliders |
| Lucide React | ^0.473 | Icons |

## 📋 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/live-matches` | Live matches |
| `/match/[id]` | Match details |
| `/predictions` | Predictions |
| `/commentary` | Commentary |
| `/shorts` | Short reels |
| `/player/[id]` | Player profile |
| `/premium` | Subscription |
| `/news/[id]` | News article |
| `/profile` | User profile |
| `/login` | Login |
| `/signup` | Signup |

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build & Deploy
```bash
npm run build
npm run start
```

### Lint
```bash
npm run lint
```

## 🎨 Design Features

- **Gradient Theme**: Fuchsia → Violet → Indigo
- **Glassmorphism**: Transparent cards with backdrop blur
- **Animations**: Framer Motion smooth transitions
- **Dark Mode**: Professional dark purple UI
- **Responsive**: Mobile-first, adapts to all screen sizes

## 📱 Responsive Design

- **Mobile**: Single column, bottom navigation
- **Tablet**: 2-column layout (sm:, md:)
- **Desktop**: Sidebar + content, 3-column grids (lg:, xl:)

## 🔗 Dynamic Routes

- `/match/[id]` - Match detail pages
- `/player/[id]` - Player profile pages
- `/news/[id]` - News article pages

Routes pull data from `src/lib/dummy-data.ts`.

## 🎯 Components

### Layout Components
- `Navbar` - Sticky header
- `MobileBottomNav` - Mobile navigation
- `Sidebar` - Desktop sidebar
- `Footer` - Site footer
- `ContentShell` - Layout wrapper

### UI Components
- `Button` - Primary, secondary, ghost variants
- `Card` - Glassmorphic cards
- `SectionTitle` - Section headers

### Feature Cards
- `MatchCard` - Match summary
- `LiveScoreCard` - Live score display
- `NewsCard` - News story
- `ShortsCard` - Shorts/reels
- `PremiumPlanCard` - Subscription plan
- `PlayerStatsCard` - Player profile

## 🔄 Future Features

- [ ] Real-time data integration
- [ ] User authentication
- [ ] Backend API
- [ ] Database
- [ ] Payment system
- [ ] Mobile app
- [ ] WebSocket updates
- [ ] Push notifications

## 📄 License

MIT License
