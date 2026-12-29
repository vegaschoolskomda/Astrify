import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { AstrifyKonsultasi } from "@/components/AstrifyKonsultasi";

export const metadata: Metadata = {
  title: "Konsultasi Gratis — Astrify",
  description:
    "Ceritakan kebutuhan website bisnis lokal atau UMKM Anda. Pesan otomatis tersusun rapi dan langsung terhubung ke WhatsApp Astrify.",
};

export const viewport: Viewport = {
  themeColor: "#1552C8",
};

export default function KonsultasiPage() {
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
      <Suspense fallback={null}>
        <AstrifyKonsultasi />
      </Suspense>
    </>
  );
}
