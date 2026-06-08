import AssetImage from "@/components/AssetImage";
import FadeIn from "@/components/FadeIn";

export default function Hero() {
  return (
    <section className="case-section min-h-[850px] bg-[radial-gradient(circle_at_70%_45%,#ffffff_0%,#f5f5f5_46%,#e8e8e8_100%)]">
      <div className="absolute inset-0 bg-white/58" />
      <div className="absolute -left-[8vw] top-[135px] h-[490px] w-[820px] opacity-[0.12]">
        <AssetImage src="background-car.png" alt="" priority sizes="70vw" className="object-contain" />
      </div>
      <div className="case-inner grid min-h-[690px] grid-cols-[0.92fr_1.08fr] items-center gap-8 max-lg:grid-cols-1">
        <FadeIn className="relative z-10 pt-2">
          <div className="relative mb-20 h-[74px] w-[206px] max-sm:mb-12">
            <AssetImage src="logo.png" alt="Carosa" priority sizes="210px" className="object-contain object-left" />
          </div>
          <h1 className="text-[clamp(76px,9.1vw,138px)] font-black italic leading-[0.85] tracking-[0] text-carosaBlue">
            Carosa
          </h1>
          <p className="mt-7 text-[clamp(28px,3.4vw,52px)] font-black italic leading-none text-carosaBlue">
            Car Commerce Platform
          </p>
          <p className="mt-7 max-w-[720px] text-[clamp(18px,1.75vw,27px)] font-bold text-ink">
            Buy • Sell • Finance • Manage Vehicles Seamlessly
          </p>
          <div className="mt-10 flex items-end gap-5">
            <span className="h-[8px] w-[152px] rounded-full bg-carosaBlue" />
            <span className="h-[78px] w-[26px] bg-carosaBlue" />
            <span className="h-[52px] w-[26px] bg-carosaBlue" />
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="relative z-10 h-[460px] max-lg:h-[330px]">
          <div className="absolute -right-[8vw] top-[40px] h-[400px] w-[810px] max-lg:left-1/2 max-lg:right-auto max-lg:w-[92vw] max-lg:-translate-x-1/2">
            <AssetImage src="hero-car.png" alt="Blue luxury sports car" priority sizes="65vw" className="object-contain drop-shadow-2xl" />
          </div>
          <div className="absolute bottom-[20px] right-[12px] h-12 w-[540px] rounded-[50%] bg-black/20 blur-2xl max-lg:left-1/2 max-lg:right-auto max-lg:w-[62vw] max-lg:-translate-x-1/2" />
        </FadeIn>
      </div>

      <div className="absolute bottom-[58px] left-1/2 z-20 w-[min(980px,86vw)] -translate-x-1/2 rounded-[34px] bg-carosaGreen px-10 py-5 text-center text-[clamp(20px,2.2vw,34px)] font-black italic leading-tight text-white shadow-glass">
        Transforming Car Buying &amp; Selling Experience Digitally
      </div>
    </section>
  );
}
