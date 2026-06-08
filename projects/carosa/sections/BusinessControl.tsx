import AssetImage from "@/components/AssetImage";
import FadeIn from "@/components/FadeIn";
import FeatureItem from "@/components/FeatureItem";

const controls = [
  "Car listings & inventory management",
  "User & KYC verification system",
  "Offer & negotiation tracking",
  "Loan & finance management",
  "Content & banner control",
  "Role-based access & permissions"
];

export default function BusinessControl() {
  return (
    <section className="case-section bg-white">
      <div className="decor-marks bottom-[74px] right-[7vw]" />
      <div className="case-inner">
        <FadeIn className="grid grid-cols-3 gap-x-12 gap-y-8 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {controls.map((item) => (
            <FeatureItem key={item} title={item} icon="blue" />
          ))}
        </FadeIn>

        <div className="mt-20 grid grid-cols-[1.05fr_0.95fr] items-center gap-14 max-lg:grid-cols-1">
          <FadeIn className="relative h-[430px] max-sm:h-[300px]">
            <div className="absolute left-[-5%] top-[26px] h-[360px] w-[760px] rotate-[-5deg] rounded-[22px] shadow-car max-lg:left-0 max-lg:w-full">
              <AssetImage src="dashboard.jpg" alt="Carosa admin dashboard" sizes="58vw" className="rounded-[22px] object-cover" />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="heading-kicker">BUSINESS CONTROL</p>
            <h2 className="case-title mt-5">Admin &amp; Platform Management</h2>
            <p className="mt-9 max-w-[650px] text-[25px] font-semibold leading-10 text-neutral-800">
              A powerful backend system enabling complete control over inventory,
              verification, content, finance, access, and platform operations.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
