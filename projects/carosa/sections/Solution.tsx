import FadeIn from "@/components/FadeIn";
import FeatureItem from "@/components/FeatureItem";
import PhoneCluster from "@/components/PhoneCluster";

const solutions = [
  "Unified platform",
  "Verified inspections",
  "Seamless experience",
  "Dealer-enabled ecosystem"
];

export default function Solution() {
  return (
    <section className="case-section bg-white">
      <div className="decor-marks bottom-[70px] left-[8vw]" />
      <div className="case-inner grid grid-cols-[0.95fr_1.05fr] items-center gap-14 max-lg:grid-cols-1">
        <FadeIn>
          <p className="heading-kicker">OUR APPROACH</p>
          <h2 className="case-title mt-5">The Solution</h2>
          <div className="blue-divider" />
          <p className="max-w-[660px] text-[25px] font-semibold leading-10 text-neutral-800">
            We built Carosa as a complete digital ecosystem that connects users, dealers,
            services, finance, and ownership workflows through one premium platform.
          </p>
          <div className="mt-10 grid gap-7">
            {solutions.map((item) => (
              <FeatureItem key={item} title={item} />
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="relative h-[620px] max-lg:h-[500px] max-sm:h-[410px]">
          <PhoneCluster
            className="h-full"
            phones={[
              { src: "phone-1-sol.jpg", className: "left-[19%] top-[55px] h-[520px] w-[252px] rotate-[-4deg] max-sm:h-[380px] max-sm:w-[184px]" },
              { src: "phone-2-sol.jpg", className: "left-[50%] top-[92px] h-[520px] w-[252px] rotate-[6deg] max-sm:left-[49%] max-sm:h-[380px] max-sm:w-[184px]" }
            ]}
          />
        </FadeIn>
      </div>
    </section>
  );
}
