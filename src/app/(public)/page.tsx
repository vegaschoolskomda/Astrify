import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceIcon } from "@/components/ServiceIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhatsappDisplay } from "@/lib/format";
import { getAllServices, getFaqs, getPublicSettings } from "@/lib/store";

export default function HomePage() {
  const settings = getPublicSettings();
  const services = getAllServices({ activeOnly: true });
  const faqs = getFaqs({ activeOnly: true });

  const professionalServices = services.filter(
    (s) => s.accessType === "PROFESSIONAL"
  );
  const accountServices = services.filter(
    (s) => s.accessType === "ACCOUNT_BASED"
  );

  return (
    <div>
      {/* 1. Asymmetric Split Hero: clear focal point + direct interactive directory */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="container-page py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.03em] text-[#101828] sm:text-[3rem] lg:text-[3.5rem]">
                {settings.heroTitle}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#475467] md:text-lg">
                {settings.heroSubtitle}
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link href="/services" className="btn-primary">
                  Buka Katalog Layanan
                </Link>
                <Link
                  href="/services/website-development"
                  className="btn-secondary"
                >
                  Pesan Jasa Website
                </Link>
              </div>
              <p className="text-xs font-medium text-[#667085]">
                {settings.slogan} {settings.brandStatement}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[#E5E7EB] bg-[#F7F8FA] p-2">
                <div className="rounded-[8px] border border-[#E5E7EB] bg-white divide-y divide-[#E5E7EB]">
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-xs font-semibold text-[#101828]">
                      Jalur Akses Astrify
                    </span>
                    <span className="text-xs text-[#667085]">
                      Pilih sesuai kebutuhan
                    </span>
                  </div>
                  <Link
                    href="/services/website-development"
                    className="flex items-start justify-between gap-4 px-4 py-4 hover:bg-[#F7F8FA] transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#101828]">
                        Professional Services
                      </p>
                      <p className="text-xs leading-relaxed text-[#667085]">
                        Formulir khusus, langsung tersusun menjadi pesan WhatsApp ke{" "}
                        <span className="tabular-nums">
                          {formatWhatsappDisplay(settings.whatsappNumber)}
                        </span>
                        .
                      </p>
                    </div>
                    <StatusBadge tone="neutral">Tanpa Login</StatusBadge>
                  </Link>
                  <Link
                    href="/dashboard"
                    className="flex items-start justify-between gap-4 px-4 py-4 hover:bg-[#F7F8FA] transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#101828]">
                        Account-Based Services
                      </p>
                      <p className="text-xs leading-relaxed text-[#667085]">
                        Router, Bot, Payment, dan Cloud dikelola dari satu akun pelanggan.
                      </p>
                    </div>
                    <StatusBadge tone="blue">Satu Akun</StatusBadge>
                  </Link>
                  <Link
                    href="/otp"
                    className="flex items-start justify-between gap-4 px-4 py-4 hover:bg-[#F7F8FA] transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#101828]">
                        Astrify OTP
                      </p>
                      <p className="text-xs leading-relaxed text-[#667085]">
                        Pembelian guest checkout tanpa registrasi dengan token tracking aman.
                      </p>
                    </div>
                    <StatusBadge tone="dark">Guest OTP</StatusBadge>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Principles Strip (typographic, no boxed cards) */}
      <section className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
        <div className="container-page py-12 md:py-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            <div className="space-y-2 border-t border-[#101828] pt-4">
              <p className="text-xs font-medium text-[#667085] tabular-nums">01</p>
              <h2 className="text-base font-semibold text-[#101828]">
                Explore Without Login
              </h2>
              <p className="text-sm leading-relaxed text-[#475467]">
                Seluruh katalog layanan, paket, formulir, dan ketentuan platform dapat
                dipelajari bebas tanpa membuat akun.
              </p>
            </div>
            <div className="space-y-2 border-t border-[#D0D5DD] pt-4">
              <p className="text-xs font-medium text-[#667085] tabular-nums">02</p>
              <h2 className="text-base font-semibold text-[#101828]">
                Order Without Friction
              </h2>
              <p className="text-sm leading-relaxed text-[#475467]">
                Setiap jasa profesional memiliki formulir spesifik yang menghasilkan
                pesan WhatsApp siap kirim tanpa mengetik ulang.
              </p>
            </div>
            <div className="space-y-2 border-t border-[#D0D5DD] pt-4">
              <p className="text-xs font-medium text-[#667085] tabular-nums">03</p>
              <h2 className="text-base font-semibold text-[#101828]">
                Manage With One Account
              </h2>
              <p className="text-sm leading-relaxed text-[#475467]">
                Gunakan satu akun Astrify untuk mengelola API key Router, Bot,
                pengajuan Payment, dan instance Cloud.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Professional Services as structured hairline list */}
      <section className="py-16 md:py-24">
        <div className="container-page space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#101828] md:text-3xl">
                Professional Services
              </h2>
              <p className="text-sm leading-relaxed text-[#475467] md:text-base">
                Pilih jasa yang kamu butuhkan, isi formulir khususnya, lalu lanjutkan
                konsultasi langsung melalui WhatsApp resmi Astrify tanpa login.
              </p>
            </div>
            <Link href="/services" className="btn-secondary self-start md:self-auto">
              Lihat Semua Layanan
            </Link>
          </div>

          <div className="divide-y divide-[#E5E7EB] rounded-[12px] border border-[#E5E7EB] bg-white">
            {professionalServices.map((svc) => (
              <div
                key={svc.slug}
                className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-[#F7F8FA] text-[#101828]">
                    <ServiceIcon iconKey={svc.iconKey} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-[#101828]">
                        {svc.name}
                      </h3>
                      <StatusBadge tone="neutral">Formulir WhatsApp</StatusBadge>
                    </div>
                    <p className="max-w-2xl text-sm leading-relaxed text-[#475467]">
                      {svc.shortDesc}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/services/${svc.slug}`}
                  className="btn-secondary shrink-0 self-start md:self-center"
                >
                  {svc.ctaLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Account-Based Ecosystem (2x2 architectural panels) */}
      <section className="border-y border-[#E5E7EB] bg-white py-16 md:py-24">
        <div className="container-page space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#101828] md:text-3xl">
              Account-Based Services
            </h2>
            <p className="text-sm leading-relaxed text-[#475467] md:text-base">
              Informasi layanan dapat dibuka secara publik. Pengelolaan saldo,
              instance, pengajuan merchant, dan tagihan dilakukan melalui satu akun
              Astrify.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {accountServices.map((svc) => (
              <article
                key={svc.slug}
                className="flex flex-col justify-between rounded-[12px] border border-[#E5E7EB] bg-[#F7F8FA] p-6 md:p-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-white text-[#0667C2]">
                      <ServiceIcon iconKey={svc.iconKey} />
                    </div>
                    <StatusBadge tone="blue">{svc.categoryName}</StatusBadge>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-[#101828]">
                      {svc.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475467]">
                      {svc.shortDesc}
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#475467]">
                    {svc.features.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#667085]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 pt-4 border-t border-[#E5E7EB]">
                  <Link href={`/services/${svc.slug}`} className="btn-secondary">
                    Detail Layanan
                  </Link>
                  {svc.ctaHref && (
                    <Link href={svc.ctaHref} className="btn-primary">
                      {svc.ctaLabel}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Astrify OTP High-Contrast Band */}
      <section className="bg-[#101828] py-16 text-white md:py-20">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-4">
              <StatusBadge
                tone="neutral"
                className="border-white/20 bg-white/10 text-white"
              >
                Layanan Khusus Tanpa Login
              </StatusBadge>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                Astrify OTP: Pembelian Guest dengan Pelacakan Bertoken
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#D0D5DD] md:text-base">
                Tidak perlu registrasi akun. Cukup isi nama pemesan dan pilih layanan
                yang didukung provider resmi. Setiap pesanan dilindungi token
                pelacakan acak serta informasi batas waktu dan kebijakan refund yang
                jelas.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <Link
                href="/otp"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[8px] bg-white px-5 text-sm font-medium text-[#101828] hover:bg-[#F2F4F7] transition-colors sm:w-auto"
              >
                Buka Astrify OTP
              </Link>
              <p className="text-xs text-[#98A2B3] lg:text-right">
                Hanya untuk kebutuhan sah melalui provider resmi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Real Astrify-specific FAQ */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#101828]">
                Pertanyaan Umum
              </h2>
              <p className="text-sm leading-relaxed text-[#475467]">
                Jawaban seputar alur pemesanan WhatsApp, akun terpadu, integrasi
                provider resmi, dan pelacakan OTP.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
