import AssetImage from "@/components/AssetImage";
import FadeIn from "@/components/FadeIn";
import FeatureItem from "@/components/FeatureItem";
import PhoneCluster from "@/components/PhoneCluster";
import SectionBackdrop from "@/components/SectionBackdrop";

const delivered = [
  "Designed and developed a complete car commerce ecosystem",
  "Built scalable mobile & web platform architecture",
  "Implemented secure inspection & RC transfer workflows",
  "Integrated finance modules and user journey optimization",
  "Delivered seamless UI/UX focused on conversion and trust"
];

export default function Contribution() {
  return (
    <section className="case-section bg-paper">
      <SectionBackdrop className="left-[-180px] top-[220px] h-[430px] w-[850px] opacity-[0.1]" />
      <div className="case-inner grid grid-cols-[1.05fr_0.95fr] items-center gap-14 max-lg:grid-cols-1">
        <FadeIn className="relative h-[600px] max-lg:h-[500px] max-sm:h-[400px]">
          <div className="absolute left-[2%] top-[86px] h-[390px] w-[570px] rounded-[26px] shadow-car max-sm:h-[240px] max-sm:w-[78vw]">
            <AssetImage src="dashboard.jpg" alt="Carosa tablet dashboard" sizes="45vw" className="rounded-[26px] object-cover" />
          </div>
          <PhoneCluster
            className="h-full"
            phones={[
              { src: "phone-1.jpg", className: "left-[55%] top-[36px] h-[470px] w-[226px] rotate-[5deg] max-sm:left-[54%] max-sm:h-[330px] max-sm:w-[158px]" },
              { src: "phone-2.jpg", className: "left-[75%] top-[170px] h-[382px] w-[184px] rotate-[-4deg] max-sm:left-[70%] max-sm:h-[270px] max-sm:w-[130px]" }
            ]}
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="heading-kicker">OUR CONTRIBUTION</p>
          <h2 className="case-title mt-5">What We Delivered</h2>
          <div className="blue-divider" />
          <div className="mt-10 grid gap-7">
            {delivered.map((item) => (
              <FeatureItem key={item} title={item} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
