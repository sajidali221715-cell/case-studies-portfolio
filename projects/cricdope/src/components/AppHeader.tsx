import Link from "next/link";
import { Bell, Crown, Search } from "lucide-react";

export function AppHeader({ title = "Cricdope", subtitle = "Live cricket updates" }: { title?: string; subtitle?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between md:hidden">
      <div className="flex items-center gap-3">
        <Link href="/profile" className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#6A00FF,#FF2E63)] text-base font-black text-white shadow-lg shadow-[#FF2E63]/20">
          CD
        </Link>
        <div>
          <h1 className="text-xl font-black leading-tight text-[#11121A] md:text-3xl lg:text-4xl">{title}</h1>
          <p className="text-xs font-semibold text-[#6d627b] md:text-sm">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Link href="/premium" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2B0057] shadow-lg shadow-black/10 ring-1 ring-black/5">
          <Crown className="h-5 w-5" />
        </Link>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2B0057] shadow-lg shadow-black/10 ring-1 ring-black/5">
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export function SearchBar() {
  return (
    <div className="flex h-12 items-center gap-3 rounded-2xl bg-white px-4 text-[#8b8794] shadow-lg shadow-black/15">
      <Search className="h-4 w-4" />
      <span className="text-xs font-bold">Search matches, players, teams</span>
    </div>
  );
}
