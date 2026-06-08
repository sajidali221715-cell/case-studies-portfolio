import Link from "next/link";
import { Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-10 text-slate-400 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 md:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-fuchsia-300/80">Cricdope</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">Premium cricket analytics, live score insights, reels, and news for fans who want a smarter match experience.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <Link href="/premium" className="hover:text-white">Premium</Link>
          <Link href="/live-matches" className="hover:text-white">Live</Link>
          <Link href="/news/news-1" className="hover:text-white">News</Link>
          <span className="inline-flex items-center gap-2 text-slate-500">Follow</span>
          <Twitter className="h-4 w-4" />
          <Instagram className="h-4 w-4" />
          <Youtube className="h-4 w-4" />
          <Linkedin className="h-4 w-4" />
        </div>
      </div>
    </footer>
  );
}
