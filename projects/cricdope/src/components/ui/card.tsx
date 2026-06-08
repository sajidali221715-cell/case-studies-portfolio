import clsx from "clsx";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={clsx("rounded-2xl bg-white p-4 text-[#1A0033] shadow-[0_12px_28px_rgba(12,0,32,0.14)] ring-1 ring-black/5", className)}>
      {children}
    </div>
  );
}
