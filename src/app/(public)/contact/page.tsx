import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageSquare, ExternalLink } from "lucide-react";
import { formatWhatsappDisplay } from "@/lib/format";
import { getPublicSettings } from "@/lib/store";
import { buildWhatsAppClickToChatUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Astrify melalui WhatsApp resmi atau email untuk pertanyaan dan konsultasi layanan.",
};

export default function ContactPage() {
  const settings = getPublicSettings();
  const quickWaUrl = buildWhatsAppClickToChatUrl(
    settings.whatsappNumber,
    "Halo Astrify, saya ingin bertanya mengenai layanan digital yang tersedia."
  );

  return (
    <div className="container-page py-12 md:py-16 space-y-12">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] md:text-4xl">
          Hubungi Astrify
        </h1>
        <p className="text-base leading-relaxed text-[#475467]">
          Untuk pemesanan jasa profesional, kami sarankan mengisi formulir khusus di
          halaman masing-masing layanan agar seluruh kebutuhanmu otomatis tersusun
          menjadi pesan WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="surface-card p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-[#F7F8FA] text-[#0667C2]">
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-semibold text-[#101828]">WhatsApp Resmi</h2>
          <p className="text-sm text-[#475467] tabular-nums">
            {formatWhatsappDisplay(settings.whatsappNumber)}
          </p>
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full"
          >
            Chat WhatsApp
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="surface-card p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-[#F7F8FA] text-[#0667C2]">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-semibold text-[#101828]">Email</h2>
          <p className="text-sm text-[#475467]">{settings.contactEmail}</p>
          <a
            href={`mailto:${settings.contactEmail}`}
            className="btn-secondary w-full"
          >
            Kirim Email
          </a>
        </div>

        <div className="surface-card p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-[#F7F8FA] text-[#0667C2]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-semibold text-[#101828]">Lokasi</h2>
          <p className="text-sm text-[#475467]">{settings.location}</p>
          <p className="text-xs text-[#667085]">
            Layanan tersedia secara daring untuk seluruh Indonesia.
          </p>
        </div>
      </div>

      <div className="surface-card p-6 md:p-8 space-y-4">
        <h2 className="text-lg font-semibold text-[#101828]">
          Formulir Pemesanan Berdasarkan Jasa
        </h2>
        <p className="text-sm text-[#475467]">
          Pilih jasa berikut untuk mengisi detail kebutuhan dan membuat pesan WhatsApp
          secara otomatis:
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/services/website-development" className="btn-primary">
            Website Development
          </Link>
          <Link href="/services/ui-ux-design" className="btn-secondary">
            UI/UX Design
          </Link>
          <Link href="/services/software-development" className="btn-secondary">
            Software Development
          </Link>
          <Link href="/services/custom-solutions" className="btn-secondary">
            Custom Solutions
          </Link>
        </div>
      </div>
    </div>
  );
}
