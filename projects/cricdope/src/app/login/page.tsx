"use client";

import Link from "next/link";
import { Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="mx-auto min-h-screen max-w-md px-4 pb-28 pt-12">
      <div className="mb-10 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-[linear-gradient(135deg,#6A00FF,#FF2E63)] text-3xl font-black shadow-2xl shadow-black/30">C</div>
        <h1 className="mt-5 text-[28px] font-black text-[#11121A]">Welcome Back</h1>
        <p className="mt-2 text-xs font-semibold text-[#6d627b]">Login to continue with Cricdope</p>
      </div>
      <div className="rounded-[24px] bg-white p-5 shadow-2xl shadow-black/15 ring-1 ring-black/5">
        <label className="text-xs font-black text-[#1A0033]">Mobile Number</label>
        <div className="mt-2 flex h-12 items-center gap-3 rounded-xl bg-[#F6F1FF] px-4">
          <Smartphone className="h-4 w-4 text-[#FF2E63]" />
          <input type="tel" placeholder="+91 98765 43210" className="w-full bg-transparent text-sm font-bold text-[#1A0033] outline-none placeholder:text-[#8b8794]" />
        </div>
        <Button asChild className="mt-5 w-full">
          <Link href="/otp">Send OTP</Link>
        </Button>
        <p className="mt-5 text-center text-xs font-semibold text-[#8b8794]">New user? <Link href="/signup" className="font-black text-[#FF2E63]">Create account</Link></p>
      </div>
    </div>
  );
}
