import AssetImage from "@/components/AssetImage";

type SectionBackdropProps = {
  className?: string;
  imageClassName?: string;
};

export default function SectionBackdrop({
  className = "",
  imageClassName = ""
}: SectionBackdropProps) {
  return (
    <div className={`fade-car ${className}`}>
      <AssetImage
        src="background-car.png"
        alt=""
        sizes="100vw"
        className={`object-contain ${imageClassName}`}
      />
    </div>
  );
}
