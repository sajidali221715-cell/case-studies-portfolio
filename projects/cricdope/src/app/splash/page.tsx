"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function SplashPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.45 }} className="flex h-28 w-28 items-center justify-center rounded-[36px] bg-[linear-gradient(135deg,#6A00FF,#FF2E63)] text-5xl font-black shadow-2xl shadow-black/35">
        C
      </motion.div>
      <h1 className="mt-6 text-[34px] font-black text-[#11121A]">Cricdope</h1>
      <p className="mt-2 max-w-[260px] text-xs font-semibold leading-5 text-[#6d627b]">Premium cricket predictions, live scores and match stories.</p>
      <Link href="/login" className="mt-10 w-full rounded-xl bg-[linear-gradient(135deg,#FF2E63,#C10D46)] px-5 py-4 text-sm font-black text-white shadow-lg shadow-[#FF2E63]/25">
        Get Started
      </Link>
    </div>
  );
}
