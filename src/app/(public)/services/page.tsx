import type { Metadata } from "next";
import { ServicesCatalogClient } from "@/components/ServicesCatalogClient";
import { getAllServices } from "@/lib/store";

export const metadata: Metadata = {
  title: "Katalog Layanan",
  description:
    "Jelajahi seluruh layanan profesional, layanan berbasis akun (Router, Bot, Payment, Cloud), dan Astrify OTP tanpa login.",
};

export default function ServicesPage() {
  const services = getAllServices({ activeOnly: true });

  return (
    <div className="container-page py-12 md:py-16 space-y-10">
      <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] md:text-4xl">
          Katalog Layanan Astrify
        </h1>
        <p className="text-sm leading-relaxed text-[#475467] md:text-base">
          Semua layanan dapat dibuka dan dipelajari tanpa login. Pilih kategori di
          bawah untuk menemukan jalur pemesanan yang sesuai.
        </p>
      </div>

      <ServicesCatalogClient services={services} />
    </div>
  );
}
