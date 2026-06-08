import FadeIn from "@/components/FadeIn";
import FeatureItem from "@/components/FeatureItem";
import PhoneCluster from "@/components/PhoneCluster";

const vision = [
  "Deliver seamless experience",
  "Build trust",
  "Simplify transactions",
  "Fully digital ownership journey"
];

export default function Vision() {
  return (
    <section className="case-section bg-paper">
      <div className="decor-marks bottom-16 right-[8vw]" />
      <div className="case-inner grid grid-cols-[0.9fr_1.1fr] items-center gap-16 max-lg:grid-cols-1">
        <FadeIn className="relative h-[720px] max-lg:h-[580px] max-sm:h-[460px]">
          <PhoneCluster
            className="h-full"
            phones={[
              // Column 1 (Left)
              { src: "phone-1-vis.jpg", className: "left-[2%] top-[20px] h-[320px] w-[155px] rotate-[-4deg] z-20 max-sm:h-[200px] max-sm:w-[97px]" },
              { src: "phone-2-vis.jpg", className: "left-[4%] top-[320px] h-[320px] w-[155px] rotate-[3deg] z-10 max-sm:left-[4%] max-sm:top-[200px] max-sm:h-[200px] max-sm:w-[97px]" },

              // Column 2 (Middle)
              { src: "phone-3-vis.jpg", className: "left-[35%] top-[80px] h-[320px] w-[155px] rotate-[5deg] z-20 max-sm:left-[35%] max-sm:top-[50px] max-sm:h-[200px] max-sm:w-[97px]" },
              { src: "phone-4-vis.jpg", className: "left-[33%] top-[380px] h-[320px] w-[155px] rotate-[-4deg] z-10 max-sm:left-[33%] max-sm:top-[250px] max-sm:h-[200px] max-sm:w-[97px]" },

              // Column 3 (Right)
              { src: "phone-5-vis.jpg", className: "left-[68%] top-[10px] h-[320px] w-[155px] rotate-[-3deg] z-20 max-sm:left-[68%] max-sm:top-[10px] max-sm:h-[200px] max-sm:w-[97px]" },
              { src: "phone-6-vis.jpg", className: "left-[66%] top-[310px] h-[320px] w-[155px] rotate-[6deg] z-10 max-sm:left-[66%] max-sm:top-[210px] max-sm:h-[200px] max-sm:w-[97px]" }
            ]}
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="heading-kicker">OUR VISION</p>
          <h2 className="case-title mt-5">Redefining Car Ownership Experience</h2>
          <div className="blue-divider" />
          <p className="max-w-[720px] text-[25px] font-semibold leading-10 text-neutral-800">
            Carosa creates a trusted digital ecosystem where buying, selling, financing,
            and managing vehicles feels simple, transparent, and premium.
          </p>
          <div className="mt-10 grid gap-7">
            {vision.map((item) => (
              <FeatureItem key={item} title={item} icon="blue" />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
