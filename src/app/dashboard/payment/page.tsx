import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { paymentProviderAdapter } from "@/lib/providers";
import { StatusBadge } from "@/components/StatusBadge";

export default async function DashboardPaymentPage() {
  const user = await requireUser("/dashboard/payment");
  const apps = readStore().paymentApplications.filter((p) => p.userId === user.id);
  const configured = paymentProviderAdapter.isConfigured();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-[#101828]">Astrify Payment</h1>
          <p className="text-sm text-[#475467]">
            Integrasi pembayaran resmi, pengajuan merchant, dan monitoring transaksi.
          </p>
        </div>
        <StatusBadge tone={configured ? "ok" : "warn"}>
          {configured ? "Gateway Terhubung" : "Gateway Belum Dikonfigurasi"}
        </StatusBadge>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Total Pengajuan</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {apps.length}
          </p>
        </div>
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Kepatuhan Merchant</p>
          <p className="text-sm font-medium text-[#101828]">
            Wajib provider resmi & verifikasi webhook bertanda tangan.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/payment/applications" className="btn-primary">
          Kelola Applications
        </Link>
        <Link href="/dashboard/payment/transactions" className="btn-secondary">
          Lihat Transactions
        </Link>
      </div>
    </div>
  );
}
