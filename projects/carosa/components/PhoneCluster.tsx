import AssetImage from "@/components/AssetImage";

type Phone = {
  src: string;
  className: string;
};

type PhoneClusterProps = {
  phones: Phone[];
  className?: string;
};

export default function PhoneCluster({ phones, className = "" }: PhoneClusterProps) {
  return (
    <div className={`relative ${className}`}>
      {phones.map((phone, index) => (
        <div
          key={phone.src + index}
          className={`phone-frame phone-float absolute ${phone.className}`}
          style={{ animationDelay: `${index * 0.45}s` }}
        >
          <AssetImage
            src={phone.src}
            alt="Carosa mobile app screen"
            sizes="(max-width: 768px) 42vw, 18vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
