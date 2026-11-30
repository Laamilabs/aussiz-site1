import Image from "next/image";
import { urlForImage, type SanityImage } from "../lib/sanity";

type SanityImageViewProps = {
  image: SanityImage;
  width?: number;
  height?: number;
  fit?: "cover" | "contain";
  sizes?: string;
};

export default function SanityImageView({
  image,
  width = 1400,
  height,
  fit = "contain",
  sizes = "(max-width: 768px) 100vw, 768px",
}: SanityImageViewProps) {
  if (!image.asset) return null;

  const dimensions = image.asset.metadata?.dimensions;
  const aspectRatio = height
    ? `${width} / ${height}`
    : dimensions?.width && dimensions.height
      ? `${dimensions.width} / ${dimensions.height}`
      : "16 / 9";

  return (
    <figure>
      <div
        className="relative w-full overflow-hidden rounded-sm bg-[#003347]/8"
        style={{ aspectRatio }}
      >
        <Image
          src={urlForImage(image, width, height)}
          alt={image.alt || ""}
          fill
          sizes={sizes}
          className={fit === "cover" ? "object-cover" : "object-contain"}
        />
      </div>
      {image.caption && (
        <figcaption className="mt-2 text-sm leading-snug text-slate-500">{image.caption}</figcaption>
      )}
    </figure>
  );
}