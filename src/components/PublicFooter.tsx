import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { formatWhatsappDisplay } from "@/lib/format";
import type { PublicSiteSettings } from "@/lib/types";

export function PublicFooter({ settings }: { settings: PublicSiteSettings }) {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="container-page py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo href="/" />
            <p className="max-w-sm text-sm leading-relaxed text-[#475467]">
              {settings.slogan} {settings.brandStatement}
            </p>
            <div className="text-sm text-[#667085] space-y-1">
              <p>{settings.contactEmail}</p>
              <p className="tabular-nums">
                WhatsApp: {formatWhatsappDisplay(settings.whatsappNumber)}
              </p>
              <p>{settings.location}</p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-[#101828]">
              Layanan Profesional
            </h2>
            <ul className="space-y-2.5 text-sm text-[#475467]">
              <li>
                <Link href="/services/website-development" className="hover:text-[#101828]">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design" className="hover:text-[#101828]">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link href="/services/software-development" className="hover:text-[#101828]">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/services/custom-solutions" className="hover:text-[#101828]">
                  Custom Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#101828]">
              Ekosistem Produk
            </h2>
            <ul className="space-y-2.5 text-sm text-[#475467]">
              <li>
                <Link href="/services/astrify-router" className="hover:text-[#101828]">
                  Astrify Router
                </Link>
              </li>
              <li>
                <Link href="/services/astrify-bot" className="hover:text-[#101828]">
                  Astrify Bot
                </Link>
              </li>
              <li>
                <Link href="/services/astrify-payment" className="hover:text-[#101828]">
                  Astrify Payment
                </Link>
              </li>
              <li>
                <Link href="/services/astrify-cloud" className="hover:text-[#101828]">
                  Astrify Cloud
                </Link>
              </li>
              <li>
                <Link href="/otp" className="hover:text-[#101828]">
                  Astrify OTP
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#101828]">Platform</h2>
            <ul className="space-y-2.5 text-sm text-[#475467]">
              <li>
                <Link href="/about" className="hover:text-[#101828]">
                  Tentang Astrify
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#101828]">
                  Kontak
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#101828]">
                  Masuk Akun
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#101828]">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#E5E7EB] pt-6 text-xs text-[#667085] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <p>Seluruh pemesanan jasa diarahkan melalui WhatsApp resmi Astrify.</p>
        </div>
      </div>
    </footer>
  );
}
