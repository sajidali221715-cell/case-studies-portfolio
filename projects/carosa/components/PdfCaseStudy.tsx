import Image from "next/image";
import manifest from "@/public/assets/pdf-pages/manifest.json";

export default function PdfCaseStudy() {
  return (
    <div className="bg-[#f5f5f5]">
      {manifest.pages.map((page, index) => (
        <section
          key={page.src}
          className="mx-auto w-full max-w-[1440px] bg-white"
          aria-label={`Carosa case study page ${index + 1}`}
        >
          <Image
            src={page.src}
            alt={`Carosa case study page ${index + 1}`}
            width={page.width}
            height={page.height}
            priority={index === 0}
            sizes="100vw"
            className="block h-auto w-full"
          />
        </section>
      ))}
    </div>
  );
}
