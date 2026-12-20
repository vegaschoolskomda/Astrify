"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ServiceIcon } from "./ServiceIcon";
import { StatusBadge, accessTypeLabel } from "./StatusBadge";
import type { ServiceDef } from "@/lib/types";

const FILTER_TABS: Array<{
  key: "ALL" | "PROFESSIONAL" | "ACCOUNT_BASED" | "OTP_GUEST";
  label: string;
}> = [
  { key: "ALL", label: "Semua Layanan" },
  { key: "PROFESSIONAL", label: "Professional Services" },
  { key: "ACCOUNT_BASED", label: "Account-Based" },
  { key: "OTP_GUEST", label: "Astrify OTP" },
];

export function ServicesCatalogClient({ services }: { services: ServiceDef[] }) {
  const [activeFilter, setActiveFilter] = useState<
    "ALL" | "PROFESSIONAL" | "ACCOUNT_BASED" | "OTP_GUEST"
  >("ALL");

  const filtered = useMemo(() => {
    if (activeFilter === "ALL") return services;
    return services.filter((s) => s.accessType === activeFilter);
  }, [activeFilter, services]);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter kategori akses layanan"
        className="flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-4"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab.key)}
              className={`min-h-[40px] rounded-[8px] border px-4 text-sm font-medium transition-colors ${
                isActive
                  ? "border-[#101828] bg-[#101828] text-white"
                  : "border-[#E5E7EB] bg-white text-[#475467] hover:border-[#98A2B3] hover:text-[#101828]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card p-8 text-sm text-[#667085]">
          Tidak ada layanan aktif pada kategori ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((svc) => {
            const badge = accessTypeLabel(svc.accessType);
            const href =
              svc.slug === "astrify-otp" ? "/otp" : `/services/${svc.slug}`;
            return (
              <article
                key={svc.slug}
                className="surface-card flex h-full flex-col justify-between p-6 transition-colors hover:border-[#D0D5DD]"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-[#F7F8FA] text-[#101828]">
                      <ServiceIcon iconKey={svc.iconKey} />
                    </div>
                    <StatusBadge tone={badge.tone}>{badge.label}</StatusBadge>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#667085]">
                      {svc.categoryName}
                    </p>
                    <h2 className="text-lg font-semibold text-[#101828]">
                      {svc.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475467]">
                      {svc.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
                  <Link
                    href={href}
                    className="btn-secondary w-full"
                  >
                    {svc.slug === "astrify-otp"
                      ? "Buka Astrify OTP"
                      : svc.accessType === "PROFESSIONAL"
                      ? "Detail & Formulir"
                      : "Lihat Detail Layanan"}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
