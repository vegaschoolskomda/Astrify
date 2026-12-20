import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { routerProviderAdapter } from "@/lib/providers";
import { formatRupiah } from "@/lib/format";
import { StatusBadge } from "@/components/StatusBadge";

export default async function DashboardRouterPage() {
  const user = await requireUser("/dashboard/router");
  const store = readStore();
  const keys = store.apiKeys.filter((k) => k.userId === user.id && k.isActive);
  const configured = routerProviderAdapter.isConfigured();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-[#101828]">Astrify Router</h1>
          <p className="text-sm text-[#475467]">
            Kelola API key, saldo Rupiah, dan monitoring permintaan AI API.
          </p>
        </div>
        <StatusBadge tone={configured ? "ok" : "warn"}>
          {configured ? "Provider Terhubung" : "Provider Belum Dikonfigurasi"}
        </StatusBadge>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Saldo Aktif</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {formatRupiah(user.routerBalanceIdr)}
          </p>
        </div>
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">API Key Aktif</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {keys.length}
          </p>
        </div>
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Status Upstream AI</p>
          <p className="text-sm font-medium text-[#101828]">
            {configured ? "Siap menerima permintaan" : "Menunggu API Key Server"}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/router/api-keys" className="btn-primary">
          Kelola API Keys
        </Link>
        <Link href="/dashboard/router/topup" className="btn-secondary">
          Top Up Saldo (Mulai Rp1.000)
        </Link>
        <Link href="/dashboard/router/usage" className="btn-secondary">
          Lihat Usage Logs
        </Link>
      </div>
    </div>
  );
}
