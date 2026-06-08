import FadeIn from "@/components/FadeIn";
import FeatureItem from "@/components/FeatureItem";
import PhoneCluster from "@/components/PhoneCluster";

const problems = [
  "Fragmented car buying & selling experience",
  "Lack of trust in inspections & RC transfer",
  "No unified platform for buy, sell & finance",
  "Complex and outdated user experience"
];

export default function Problem() {
  return (
    <section className="case-section bg-paper">
      <div className="absolute left-[48%] top-[90px] text-[118px] font-black italic text-carosaBlue/10">?</div>
      <div className="absolute right-[8%] top-[205px] text-[178px] font-black italic text-carosaGreen/20">?</div>
      <div className="case-inner grid grid-cols-[0.95fr_1.05fr] items-center gap-12 max-lg:grid-cols-1">
        <FadeIn>
          <p className="heading-kicker">UNDERSTANDING THE PROBLEM</p>
          <h2 className="case-title mt-5">The Challenge</h2>
          <div className="blue-divider" />
          <div className="mt-12 space-y-9">
            {problems.map((item) => (
              <FeatureItem key={item} title={item} icon="blue" />
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="relative h-[640px] max-lg:h-[520px] max-sm:h-[440px]">
          <PhoneCluster
            className="h-full"
            phones={[
              { src: "phone-3.jpg", className: "left-[2%] top-[30px] h-[480px] w-[230px] rotate-[-6deg] z-20 max-sm:h-[320px] max-sm:w-[155px]" },
              { src: "phone-4.jpg", className: "left-[26%] top-[160px] h-[420px] w-[200px] rotate-[4deg] z-10 max-sm:left-[24%] max-sm:top-[120px] max-sm:h-[280px] max-sm:w-[135px]" },
              { src: "phone-5.jpg", className: "left-[48%] top-[20px] h-[420px] w-[200px] rotate-[-5deg] z-10 max-sm:left-[44%] max-sm:top-[20px] max-sm:h-[280px] max-sm:w-[135px]" },
              { src: "phone-6.jpg", className: "left-[70%] top-[90px] h-[480px] w-[230px] rotate-[8deg] z-20 max-sm:left-[66%] max-sm:top-[90px] max-sm:h-[320px] max-sm:w-[155px]" }
            ]}
          />
        </FadeIn>
      </div>
    </section>
  );
}
