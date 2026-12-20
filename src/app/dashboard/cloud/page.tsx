import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { cloudProviderAdapter } from "@/lib/providers";
import { StatusBadge } from "@/components/StatusBadge";

export default async function DashboardCloudPage() {
  const user = await requireUser("/dashboard/cloud");
  const instances = readStore().cloudInstances.filter((c) => c.userId === user.id);
  const configured = cloudProviderAdapter.isConfigured();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-[#101828]">Astrify Cloud</h1>
          <p className="text-sm text-[#475467]">
            Kelola hosting, VPS, status server, dan penagihan dalam satu akun.
          </p>
        </div>
        <StatusBadge tone={configured ? "ok" : "warn"}>
          {configured ? "Provider Terhubung" : "Provider Belum Dikonfigurasi"}
        </StatusBadge>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Total Instance</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {instances.length}
          </p>
        </div>
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Provisioning Otomatis</p>
          <p className="text-sm font-medium text-[#101828]">
            {configured ? "Siap memproses order" : "Menunggu konfigurasi CLOUD_PROVIDER_API_KEY"}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/cloud/instances" className="btn-primary">
          Kelola Instances
        </Link>
        <Link href="/dashboard/cloud/billing" className="btn-secondary">
          Lihat Billing
        </Link>
      </div>
    </div>
  );
}
