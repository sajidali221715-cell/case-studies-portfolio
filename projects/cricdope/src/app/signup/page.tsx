"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  return (
    <div className="mx-auto min-h-screen max-w-md px-4 pb-28 pt-10">
      <h1 className="text-[28px] font-black text-[#11121A]">Create Account</h1>
      <p className="mt-1 text-xs font-semibold text-[#6d627b]">Join Cricdope premium cricket updates</p>
      <div className="mt-7 space-y-4 rounded-[24px] bg-white p-5 shadow-2xl shadow-black/15 ring-1 ring-black/5">
        <Field label="Full Name" placeholder="Sajid Ali" />
        <Field label="Mobile Number" placeholder="+91 98765 43210" />
        <Field label="Favourite Team" placeholder="India" />
        <Button asChild className="w-full">
          <Link href="/otp">Create Account</Link>
        </Button>
        <p className="text-center text-xs font-semibold text-[#8b8794]">Already registered? <Link href="/login" className="font-black text-[#FF2E63]">Login</Link></p>
      </div>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-xs font-black text-[#1A0033]">{label}</span>
      <input placeholder={placeholder} className="mt-2 h-12 w-full rounded-xl bg-[#F6F1FF] px-4 text-sm font-bold text-[#1A0033] outline-none placeholder:text-[#8b8794]" />
    </label>
  );
}
