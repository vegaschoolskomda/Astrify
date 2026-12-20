import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/prisma";
import { getProviderStatuses } from "@/lib/providers";
import { readStore } from "@/lib/store";
import { formatDateTime } from "@/lib/format";
import { StatusBadge } from "@/components/StatusBadge";

export default async function AdminOverviewPage() {
  await requireAdmin();
  const store = readStore();
  const providers = getProviderStatuses();

  const pendingOrders = store.orders.filter(
    (o) => o.status === "CONSULTATION_DRAFT" || o.status === "PENDING_PAYMENT"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-[#101828]">Ringkasan Admin</h1>
          <p className="text-sm text-[#475467]">
            Kontrol terpusat katalog layanan, pesanan, pelanggan, dan pengaturan Astrify.
          </p>
        </div>
        <StatusBadge tone={isDatabaseConfigured ? "ok" : "warn"}>
          {isDatabaseConfigured ? "PostgreSQL Terhubung" : "Mode Dev Lokal (JSON)"}
        </StatusBadge>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Pengguna Terdaftar</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {store.users.length}
          </p>
        </div>
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Layanan Aktif</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {store.services.filter((s) => s.isActive).length}
          </p>
        </div>
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Pesanan / Draf Menunggu</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {pendingOrders}
          </p>
        </div>
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs text-[#667085]">Draf Pesanan OTP</p>
          <p className="text-2xl font-semibold text-[#101828] tabular-nums">
            {store.otpOrders.length}
          </p>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[#101828]">
          Status Integrasi Provider (Server Environment)
        </h2>
        <div className="surface-card divide-y divide-[#E5E7EB]">
          {providers.map((p) => (
            <div
              key={p.key}
              className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[#101828]">{p.name}</p>
                <p className="text-xs text-[#667085]">{p.message}</p>
              </div>
              <StatusBadge tone={p.configured ? "ok" : "warn"}>
                {p.configured ? "Terkonfigurasi" : "Belum Dikonfigurasi"}
              </StatusBadge>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#101828]">Audit Log Terbaru</h2>
          <Link href="/admin/settings" className="text-xs font-medium text-[#0667C2] hover:underline">
            Pengaturan Platform
          </Link>
        </div>
        <div className="surface-card divide-y divide-[#E5E7EB]">
          {store.auditLogs.length === 0 ? (
            <p className="p-5 text-sm text-[#667085]">Belum ada aktivitas tercatat.</p>
          ) : (
            store.auditLogs.slice(0, 8).map((log) => (
              <div
                key={log.id}
                className="flex flex-col gap-1 p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-[#101828]">{log.action}</p>
                  <p className="text-xs text-[#667085]">
                    {log.actorEmail ?? "guest"} | {log.targetType} ({log.targetId ?? "-"})
                  </p>
                </div>
                <span className="text-xs text-[#667085] tabular-nums">
                  {formatDateTime(log.createdAt)}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
