import AssetImage from "@/components/AssetImage";
import FadeIn from "@/components/FadeIn";

const cards = [
  "Faster Process",
  "Improved User Trust",
  "Higher Engagement",
  "Seamless Experience",
  "Scalable Growth"
];

export default function Metrics() {
  return (
    <section className="case-section bg-white">
      <div className="case-inner">
        <div className="grid grid-cols-[0.95fr_1.05fr] items-start gap-12 max-lg:grid-cols-1">
          <FadeIn>
            <p className="heading-kicker normal-case">Performance Insights</p>
            <h2 className="case-title mt-5">Success Metrics</h2>
            <div className="blue-divider" />
          </FadeIn>
          <FadeIn delay={0.1} className="relative flex justify-end max-lg:justify-start pr-12 max-lg:pr-0">
            <div className="absolute right-[-30px] top-[-40px] h-[400px] w-[400px] rounded-full bg-carosaBlue/12 blur-3xl" />
            <div className="phone-frame phone-float relative h-[520px] w-[252px] rotate-[-3deg] shadow-phone max-sm:h-[360px] max-sm:w-[174px]">
              <AssetImage
                src="phone-story.jpg"
                alt="Carosa success metrics mobile screen"
                sizes="(max-width: 768px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.14} className="mt-20 grid grid-cols-5 gap-7 max-lg:grid-cols-3 max-sm:grid-cols-1">
          {cards.map((card) => (
            <div
              key={card}
              className="glass flex min-h-[205px] items-center justify-center rounded-[32px] border border-white/70 px-6 text-center shadow-glass"
            >
              <h3 className="text-[25px] font-black leading-tight text-carosaBlue">{card}</h3>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
