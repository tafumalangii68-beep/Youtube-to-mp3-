import Image from "next/image";
import { images, type ImageName } from "@/lib/images";

/** Renders a site illustration from lib/images.ts with correct size and alt text. */
export function SiteImage({
  name,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 80vw, 360px",
  decorative = false,
}: {
  name: ImageName;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Use empty alt when the image only repeats nearby text. */
  decorative?: boolean;
}) {
  const img = images[name];
  return (
    <Image
      src={img.src}
      width={img.width}
      height={img.height}
      alt={decorative ? "" : img.alt}
      sizes={sizes}
      priority={priority}
      className={`w-full ${/(^|s)h-/.test(className) ? "" : "h-auto"} ${className}`}
    />
  );
}

/** Rounded, softly shadowed illustration for page heroes. */
export function HeroImage({ name }: { name: ImageName }) {
  return <SiteImage name={name} priority className="rounded-2xl shadow-card ring-1 ring-line" />;
}
