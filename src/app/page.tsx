import type { Metadata, Viewport } from "next";
import { AstrifyLanding } from "@/components/AstrifyLanding";

export const metadata: Metadata = {
  title: "Astrify — Jasa Website Profesional untuk Bisnis Lokal & UMKM",
  description:
    "Astrify membantu bisnis lokal dan UMKM memiliki company profile, katalog produk digital, hingga sistem kasir/POS berbasis web yang cepat, rapi, dan mudah dikelola.",
};

export const viewport: Viewport = {
  themeColor: "#1552C8",
};

export default function HomePage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;600&family=Inter:wght@400;500;600&display=swap"
        precedence="default"
      />
      <AstrifyLanding />
    </>
  );
}
