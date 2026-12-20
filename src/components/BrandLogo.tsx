import Image from "next/image";
import Link from "next/link";

export function BrandLogo({
  href = "/",
  inverted = false,
  compact = false,
}: {
  href?: string;
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 focus-visible:rounded-md shrink-0"
      aria-label="Beranda Astrify"
    >
      <Image
        src="/img/logo/polosan_logo.png"
        alt=""
        width={120}
        height={40}
        priority
        className={`h-7 w-auto object-contain ${inverted ? "brightness-0 invert" : ""}`}
      />
      {!compact && <span className="sr-only">Astrify</span>}
    </Link>
  );
}
