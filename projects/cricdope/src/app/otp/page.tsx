"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OtpPage() {
  return (
    <div className="mx-auto min-h-screen max-w-md px-4 pb-28 pt-12">
      <div className="mb-8 text-center">
        <h1 className="text-[28px] font-black text-[#11121A]">OTP Verification</h1>
        <p className="mt-2 text-xs font-semibold text-[#6d627b]">Enter the 4 digit code sent to your mobile</p>
      </div>
      <div className="rounded-[24px] bg-white p-5 shadow-2xl shadow-black/15 ring-1 ring-black/5">
        <div className="grid grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((item) => (
            <input key={item} maxLength={1} className="h-14 rounded-xl bg-[#F6F1FF] text-center text-xl font-black text-[#1A0033] outline-none focus:ring-2 focus:ring-[#FF2E63]" />
          ))}
        </div>
        <Button asChild className="mt-6 w-full">
          <Link href="/">Verify OTP</Link>
        </Button>
        <p className="mt-5 text-center text-xs font-semibold text-[#8b8794]">Did not receive code? <span className="font-black text-[#FF2E63]">Resend</span></p>
      </div>
    </div>
  );
}
