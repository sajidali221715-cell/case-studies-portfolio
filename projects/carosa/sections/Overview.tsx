import FadeIn from "@/components/FadeIn";
import FeatureItem from "@/components/FeatureItem";
import PhoneCluster from "@/components/PhoneCluster";
import SectionBackdrop from "@/components/SectionBackdrop";

const features = [
  ["Buy Cars", "Browse verified cars with rich details and simple enquiries."],
  ["Sell Cars", "List vehicles, schedule inspections, and manage offers."],
  ["Finance", "Explore finance options with a guided digital journey."],
  ["Test Drive", "Book test drives through a seamless appointment flow."],
  ["RC Transfer", "Track ownership transfer and documentation status."],
  ["Services", "Manage post-purchase support and ownership services."]
];

export default function Overview() {
  return (
    <section className="case-section bg-white">
      <SectionBackdrop className="bottom-[30px] right-[-240px] h-[470px] w-[860px] opacity-[0.09]" />
      <div className="decor-marks bottom-16 right-[7vw]" />
      <div className="case-inner grid grid-cols-[0.9fr_1.1fr] items-center gap-16 max-lg:grid-cols-1">
        <FadeIn className="relative h-[610px] max-lg:h-[500px] max-sm:h-[420px]">
          <PhoneCluster
            className="h-full"
            phones={[
              { src: "phone-1.jpg", className: "left-[8%] top-[30px] h-[520px] w-[252px] rotate-[-5deg] max-sm:h-[380px] max-sm:w-[184px]" },
              { src: "phone-2.jpg", className: "left-[38%] top-[88px] h-[520px] w-[252px] rotate-[6deg] max-sm:left-[42%] max-sm:h-[380px] max-sm:w-[184px]" }
            ]}
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="heading-kicker">PLATFORM OVERVIEW</p>
          <h2 className="case-title mt-4">Core Features &amp; Capabilities</h2>
          <div className="blue-divider" />
          <p className="max-w-[620px] text-[24px] font-semibold leading-9 text-neutral-800">
            A complete ecosystem designed to simplify every stage of car ownership.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-x-10 gap-y-6 max-sm:grid-cols-1">
            {features.map(([title, description]) => (
              <FeatureItem key={title} title={title} description={description} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
