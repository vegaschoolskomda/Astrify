import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { StatusBadge } from "@/components/StatusBadge";

export default async function AdminPackagesPage() {
  await requireAdmin();
  const services = readStore().services;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Paket & Harga</h1>
        <p className="text-sm text-[#475467]">
          Ringkasan paket dari seluruh layanan di katalog Astrify.
        </p>
      </div>

      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
            <tr>
              <th className="px-4 py-3">Layanan</th>
              <th className="px-4 py-3">Nama Paket</th>
              <th className="px-4 py-3">Label Harga</th>
              <th className="px-4 py-3">Siklus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {services.flatMap((svc) =>
              svc.packages.map((pkg) => (
                <tr key={`${svc.slug}-${pkg.slug}`}>
                  <td className="px-4 py-3 font-medium text-[#101828]">{svc.name}</td>
                  <td className="px-4 py-3 text-[#475467]">{pkg.name}</td>
                  <td className="px-4 py-3">
                    <StatusBadge tone="blue">{pkg.priceLabel}</StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#667085]">
                    {pkg.billingCycle ?? "Per proyek"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
