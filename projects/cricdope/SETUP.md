# 🚀 Cricdope Setup & Installation Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to project**
```bash
cd "d:\Cric Dope"
```

2. **Install dependencies** *(already done)*
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

That's it! You're running Cricdope locally.

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot reload on port 3000.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in `.next/` folder.

### Start Production Server
```bash
npm run start
```
Runs the production build (requires `npm run build` first).

### Lint Code
```bash
npm run lint
```
Runs ESLint to check code quality and find issues.

## Project Commands Explained

| Command | What it does |
|---------|------------|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Run production build |
| `npm run lint` | Check code quality |

## Folder Structure Quick Guide

```
d:\Cric Dope/
├── src/
│   ├── app/              # Pages (route files)
│   ├── components/       # Reusable components
│   └── lib/             # Utilities & data
├── public/              # Static files (images, etc)
├── package.json         # Dependencies & scripts
├── tsconfig.json        # TypeScript config
├── tailwind.config.ts   # Tailwind settings
├── next.config.ts       # Next.js settings
└── README.md           # Project documentation
```

## What's Inside

### Pages (11 Routes)
- ✅ Homepage - Hero banner, live matches, news
- ✅ Live Matches - All active and upcoming matches
- ✅ Match Details - Individual match analytics
- ✅ Predictions - AI-powered match forecasts
- ✅ Commentary - Play-by-play match updates
- ✅ Shorts - Highlight reels carousel
- ✅ Player Profile - Player statistics & info
- ✅ Premium Subscription - Pricing & features
- ✅ News Details - Full article view
- ✅ User Profile - Account dashboard
- ✅ Authentication - Login & signup forms

### Components (20+ Reusable)
- Layout: Navbar, Sidebar, Footer, MobileBottomNav
- UI: Button, Card, Section Title
- Feature Cards: Match, LiveScore, News, Shorts, Premium, Player
- Commentary Timeline display

### Styling
- **Dark purple + red gradient** - Premium aesthetic
- **Glassmorphism cards** - Modern transparency effects
- **Mobile-first responsive** - Works on all devices
- **Smooth animations** - Framer Motion transitions

## Technologies

| Tech | Purpose |
|------|---------|
| Next.js 16 | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Swiper | Touch sliders |
| Lucide Icons | Icons |

## Common Tasks

### View a Specific Page
- Homepage: http://localhost:3000
- Live Matches: http://localhost:3000/live-matches
- Predictions: http://localhost:3000/predictions
- Shorts: http://localhost:3000/shorts
- Premium: http://localhost:3000/premium
- Login: http://localhost:3000/login
- Signup: http://localhost:3000/signup

### Edit a Page
1. Open `src/app/[folder]/page.tsx`
2. Make changes
3. Browser auto-reloads

### Edit a Component
1. Open `src/components/[name].tsx`
2. Make changes
3. Browser auto-reloads

### Add a New Page
1. Create folder in `src/app/`
2. Create `page.tsx` file
3. Add content
4. Route auto-creates

### Change Colors
1. Edit `tailwind.config.ts`
2. Modify theme colors
3. Save to auto-reload

## Debugging

### Check for Errors
- **Browser Console**: F12 → Console tab
- **Terminal**: Watch for build errors
- **VS Code**: Click on error squiggles

### Clear Cache
```bash
rm -rf .next
npm run dev
```

### Check TypeScript
```bash
npx tsc --noEmit
```

## Performance

- ✅ Built with Turbopack (2.3s startup)
- ✅ Fast refresh on changes
- ✅ Code splitting by route
- ✅ Optimized images
- ✅ Minified CSS/JS

## Next Steps

1. **Explore pages** - Visit different routes to see design
2. **Read components** - Check `src/components` for patterns
3. **Modify data** - Edit `src/lib/dummy-data.ts`
4. **Study styling** - Check Tailwind classes in components
5. **Add backend** - See `DEVELOPMENT.md` for integration
6. **Deploy** - See deployment section below

## Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Auto-deploys on git push

### Deploy to Other Platforms
1. Run `npm run build`
2. Deploy `.next/`, `public/`, `package.json`
3. Set `NODE_ENV=production`
4. Run `npm start`

## Troubleshooting

### "Port 3000 already in use"
```bash
npx kill-port 3000
npm run dev
```

### "Cannot find module"
```bash
rm -rf node_modules
npm install
```

### Build fails
- Check console for errors
- Ensure Node.js 18+
- Try: `npm run lint` to find issues

### Styling not applied
- Hard refresh: Ctrl+Shift+R
- Clear `.next`: `rm -rf .next`
- Restart dev server

## Resources

- 📖 [Next.js Guide](https://nextjs.org/docs)
- 🎨 [Tailwind Guide](https://tailwindcss.com/docs)
- ✨ [Framer Motion Docs](https://www.framer.com/motion/)
- 📱 [Swiper Guide](https://swiperjs.com/)
- 🟦 [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Support

For issues or questions:
1. Check error message in terminal
2. Read related documentation
3. Check `DEVELOPMENT.md` for advanced setup
4. Review component code for patterns

---

**Happy building! 🚀 Cricdope is ready for development.**
