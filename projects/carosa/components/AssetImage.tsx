import Image from "next/image";
import type { CSSProperties } from "react";

type AssetImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  style?: CSSProperties;
};

export default function AssetImage({
  src,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  style
}: AssetImageProps) {
  return (
    <Image
      src={`/assets/${src}`}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      style={style}
    />
  );
}
