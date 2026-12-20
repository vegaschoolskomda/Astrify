import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowLeft } from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ServiceOrderForm } from "@/components/ServiceOrderForm";
import { StatusBadge, accessTypeLabel } from "@/components/StatusBadge";
import { getPublicSettings, getServiceBySlug } from "@/lib/store";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Layanan Tidak Ditemukan" };
  return {
    title: service.name,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service || !service.isActive) {
    notFound();
  }

  const settings = getPublicSettings();
  const badge = accessTypeLabel(service.accessType);

  return (
    <div className="container-page py-10 md:py-16 space-y-12">
      <div className="space-y-6">
        <Link
          href="/services"
          className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#475467] hover:text-[#101828]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Katalog Layanan
        </Link>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-white text-[#0667C2]">
                <ServiceIcon iconKey={service.iconKey} />
              </div>
              <StatusBadge tone={badge.tone}>{badge.label}</StatusBadge>
              <span className="text-xs font-medium text-[#667085]">
                {service.categoryName}
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] md:text-4xl">
              {service.name}
            </h1>
            <p className="text-base leading-relaxed text-[#475467]">
              {service.description}
            </p>
          </div>

          {service.orderMethod !== "WHATSAPP_FORM" && service.ctaHref && (
            <div className="shrink-0">
              <Link href={service.ctaHref} className="btn-primary">
                {service.ctaLabel}
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Capabilities + How it works */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="surface-card p-6 space-y-4 lg:col-span-7">
          <h2 className="text-lg font-semibold text-[#101828]">
            Cakupan & Fitur Layanan
          </h2>
          <ul className="space-y-3 text-sm text-[#475467]">
            {service.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0667C2]"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card p-6 space-y-4 lg:col-span-5">
          <h2 className="text-lg font-semibold text-[#101828]">Alur Pemesanan</h2>
          <ol className="space-y-3 text-sm text-[#475467]">
            {service.howItWorks.map((step, idx) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border border-[#E5E7EB] bg-[#F7F8FA] text-xs font-semibold text-[#101828] tabular-nums">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Packages */}
      {service.packages.length > 0 && service.orderMethod !== "WHATSAPP_FORM" && (
        <section className="space-y-5">
          <h2 className="text-xl font-semibold text-[#101828]">
            Paket & Ketentuan
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {service.packages.map((pkg) => (
              <article
                key={pkg.slug}
                className={`surface-card flex flex-col justify-between p-6 ${
                  pkg.isHighlight ? "border-[#0667C2]" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-[#101828]">
                      {pkg.name}
                    </h3>
                    <p className="text-sm font-medium text-[#0667C2] tabular-nums">
                      {pkg.priceLabel}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475467]">
                    {pkg.description}
                  </p>
                  <ul className="space-y-2 pt-2 text-sm text-[#475467]">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#475467]"
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.ctaHref && (
                  <Link href={service.ctaHref} className="btn-primary mt-6 w-full">
                    {service.ctaLabel}
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Specific Order Form for Professional Services */}
      {service.orderMethod === "WHATSAPP_FORM" && (
        <section id="formulir" className="scroll-mt-24 space-y-4">
          <ServiceOrderForm
            service={service}
            destinationWhatsapp={settings.whatsappNumber}
          />
        </section>
      )}

      {/* Requirements note */}
      <div className="rounded-[12px] border border-[#E5E7EB] bg-white p-6 space-y-3">
        <h2 className="text-base font-semibold text-[#101828]">
          Hal yang Perlu Disiapkan
        </h2>
        <ul className="grid grid-cols-1 gap-2 text-sm text-[#475467] md:grid-cols-2">
          {service.requirements.map((req) => (
            <li key={req} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#667085]"
              />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
