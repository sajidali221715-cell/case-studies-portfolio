import FadeIn from "@/components/FadeIn";

const banners = [
  "Let’s Build Powerful Digital Solutions That Drive Real Impact",
  "Transform your ideas into scalable, high-performance digital products",
  "Partner with Technogigz to create secure, future-ready platforms"
];

const contacts = [
  ["Email", "info@technogigz.com"],
  ["Website", "www.technogigz.com"],
  ["Call us", "+91 00000 00000"]
];

export default function Contact() {
  return (
    <section className="case-section min-h-[820px] bg-paper">
      <div className="case-inner">
        <FadeIn className="space-y-8">
          {banners.map((banner, index) => (
            <div
              key={banner}
              className="relative min-h-[86px] w-[min(980px,92%)] bg-carosaBlue px-12 py-6 text-[clamp(21px,2.2vw,34px)] font-black italic leading-tight text-white shadow-pill [clip-path:polygon(0_0,91%_0,100%_50%,91%_100%,0_100%,7%_50%)] max-sm:px-8"
              style={{ marginLeft: `${index * 48}px` }}
            >
              {banner}
            </div>
          ))}
        </FadeIn>

        <FadeIn delay={0.12} className="mt-24 text-center">
          <h2 className="text-[clamp(58px,7.5vw,112px)] font-black italic leading-none tracking-[0]">
            <span className="text-carosaGreen">Get In</span>{" "}
            <span className="text-[#de2f2f]">Touch</span>
          </h2>
          <div className="mx-auto mt-8 h-[8px] w-[170px] rounded-full bg-carosaBlue" />
        </FadeIn>

        <FadeIn delay={0.18} className="mt-20 grid grid-cols-3 gap-8 max-lg:grid-cols-1">
          {contacts.map(([label, value]) => (
            <div
              key={label}
              className="glass rounded-full border-[5px] border-carosaBlue px-8 py-7 text-center shadow-pill"
            >
              <p className="text-[21px] font-black uppercase text-carosaGreen">{label}</p>
              <p className="mt-2 text-[22px] font-extrabold text-carosaBlue">{value}</p>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
