import Link from "next/link";
import { KeyRound, MessageSquare, QrCode, Server } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { formatRupiah, formatDateTime } from "@/lib/format";
import { StatusBadge, orderStatusMeta } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";

export default async function DashboardPage() {
  const user = await requireUser("/dashboard");
  const store = readStore();

  const myOrders = store.orders.filter((o) => o.userId === user.id);
  const myTx = store.transactions.filter((t) => t.userId === user.id);
  const myKeys = store.apiKeys.filter((k) => k.userId === user.id && k.isActive);
  const myBots = store.botInstances.filter((b) => b.userId === user.id);
  const myPayApps = store.paymentApplications.filter((p) => p.userId === user.id);
  const myCloud = store.cloudInstances.filter((c) => c.userId === user.id);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Halo, {user.name}
        </h1>
        <p className="text-sm text-[#475467]">
          Kelola seluruh layanan berbasis akun Astrify milikmu dari satu tempat.
        </p>
      </div>

      {/* Real user-scoped summary row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card p-5 space-y-1">
          <p className="text-xs font-medium text-[#667085]">Saldo Astrify Router</p>
          <p className="text-xl font-semibold text-[#101828] tabular-nums">
            {formatRupiah(user.routerBalanceIdr)}
          </p>
          <p className="text-xs text-[#667085]">
            {myKeys.length} API key aktif
          </p>
        </div>

        <div className="surface-card p-5 space-y-1">
          <p className="text-xs font-medium text-[#667085]">Astrify Bot</p>
          <p className="text-xl font-semibold text-[#101828] tabular-nums">
            {myBots.length}
          </p>
          <p className="text-xs text-[#667085]">Instance terdaftar</p>
        </div>

        <div className="surface-card p-5 space-y-1">
          <p className="text-xs font-medium text-[#667085]">Astrify Payment</p>
          <p className="text-xl font-semibold text-[#101828] tabular-nums">
            {myPayApps.length}
          </p>
          <p className="text-xs text-[#667085]">Pengajuan integrasi</p>
        </div>

        <div className="surface-card p-5 space-y-1">
          <p className="text-xs font-medium text-[#667085]">Astrify Cloud</p>
          <p className="text-xl font-semibold text-[#101828] tabular-nums">
            {myCloud.length}
          </p>
          <p className="text-xs text-[#667085]">Instance server</p>
        </div>
      </div>

      {/* Account-based services quick access */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[#101828]">
          Layanan Berbasis Akun
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/dashboard/router"
            className="surface-card flex items-start gap-4 p-5 hover:border-[#0667C2] transition-colors"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF6FF] text-[#0667C2]">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#101828]">Astrify Router</h3>
              <p className="text-xs leading-relaxed text-[#475467]">
                API key management, monitoring penggunaan, dan top up mulai Rp1.000.
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard/bot"
            className="surface-card flex items-start gap-4 p-5 hover:border-[#0667C2] transition-colors"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF6FF] text-[#0667C2]">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#101828]">Astrify Bot</h3>
              <p className="text-xs leading-relaxed text-[#475467]">
                Pengajuan dan pemantauan Personal Bot, Group Bot, serta Store Bot.
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard/payment"
            className="surface-card flex items-start gap-4 p-5 hover:border-[#0667C2] transition-colors"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF6FF] text-[#0667C2]">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#101828]">Astrify Payment</h3>
              <p className="text-xs leading-relaxed text-[#475467]">
                Pengajuan integrasi pembayaran resmi dan riwayat transaksi.
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard/cloud"
            className="surface-card flex items-start gap-4 p-5 hover:border-[#0667C2] transition-colors"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF6FF] text-[#0667C2]">
              <Server className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#101828]">Astrify Cloud</h3>
              <p className="text-xs leading-relaxed text-[#475467]">
                Manajemen permintaan hosting, VPS, status server, dan billing.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Recent orders & transactions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#101828]">Pesanan Terbaru</h2>
            <Link
              href="/dashboard/orders"
              className="text-xs font-medium text-[#0667C2] hover:underline"
            >
              Lihat semua
            </Link>
          </div>
          {myOrders.length === 0 ? (
            <EmptyState
              title="Belum ada pesanan di akun ini"
              description="Pesanan layanan berbasis akun yang kamu buat akan tercatat di sini."
              actionLabel="Buka Katalog Layanan"
              actionHref="/services"
            />
          ) : (
            <div className="surface-card divide-y divide-[#E5E7EB]">
              {myOrders.slice(0, 5).map((ord) => {
                const st = orderStatusMeta(ord.status);
                return (
                  <div
                    key={ord.id}
                    className="flex items-center justify-between gap-3 p-4 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#101828]">
                        {ord.serviceName}
                      </p>
                      <p className="text-xs text-[#667085] tabular-nums">
                        {ord.orderCode} | {formatDateTime(ord.createdAt)}
                      </p>
                    </div>
                    <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#101828]">
              Transaksi Terbaru
            </h2>
            <Link
              href="/dashboard/transactions"
              className="text-xs font-medium text-[#0667C2] hover:underline"
            >
              Lihat semua
            </Link>
          </div>
          {myTx.length === 0 ? (
            <EmptyState
              title="Belum ada transaksi"
              description="Riwayat pembayaran yang diverifikasi server akan muncul di sini setelah payment gateway aktif."
            />
          ) : (
            <div className="surface-card divide-y divide-[#E5E7EB]">
              {myTx.slice(0, 5).map((tx) => {
                const st = orderStatusMeta(tx.status);
                return (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between gap-3 p-4 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#101828] tabular-nums">
                        {formatRupiah(tx.amountIdr)}
                      </p>
                      <p className="text-xs text-[#667085] tabular-nums">
                        {tx.referenceCode}
                      </p>
                    </div>
                    <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
