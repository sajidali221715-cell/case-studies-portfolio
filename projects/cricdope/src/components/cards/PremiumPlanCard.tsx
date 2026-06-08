import { PremiumPlan } from "@/lib/dummy-data";
import { Card } from "@/components/ui/card";
import { Check, Crown } from "lucide-react";

export function PremiumPlanCard({ plan }: { plan: PremiumPlan }) {
  return (
    <Card className={`overflow-hidden p-0 ${plan.popular ? "ring-2 ring-[#FF2E63]" : ""}`}>
      <div className="bg-[linear-gradient(135deg,#6A00FF_0%,#FF2E63_100%)] p-4 text-white lg:p-5">
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
            <Crown className="h-5 w-5 fill-white/30" />
          </span>
          {plan.popular ? <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase text-[#FF2E63]">Popular</span> : null}
        </div>
        <p className="mt-4 text-sm font-extrabold uppercase">{plan.name}</p>
        <p className="mt-1 text-3xl font-black">{plan.price}</p>
      </div>
      <div className="space-y-4 p-4 lg:p-5">
        <ul className="space-y-3 text-xs font-semibold text-[#6d627b] lg:text-sm">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <Check className="h-4 w-4 rounded-full bg-[#FF2E63] p-0.5 text-white" />
              {feature}
            </li>
          ))}
        </ul>
        <button className="w-full rounded-xl bg-[linear-gradient(135deg,#FF2E63_0%,#C10D46_100%)] px-5 py-3 text-sm font-black text-white shadow-lg shadow-[#FF2E63]/25">Choose Plan</button>
      </div>
    </Card>
  );
}
