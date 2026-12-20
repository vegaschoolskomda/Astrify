import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { EmptyState } from "@/components/EmptyState";
import { StatusBadge, orderStatusMeta } from "@/components/StatusBadge";

export default async function AdminPaymentsPage() {
  await requireAdmin();
  const store = readStore();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Transaksi & Pembayaran
        </h1>
        <p className="text-sm text-[#475467]">
          Pengajuan integrasi Astrify Payment dan transaksi terverifikasi server.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[#101828]">
          Pengajuan Astrify Payment
        </h2>
        {store.paymentApplications.length === 0 ? (
          <EmptyState
            title="Belum ada pengajuan merchant"
            description="Pengajuan yang dikirim pelanggan dari /dashboard/payment/applications akan tampil di sini."
          />
        ) : (
          <div className="surface-card overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
                <tr>
                  <th className="px-4 py-3">Bisnis</th>
                  <th className="px-4 py-3">Bidang</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Diajukan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {store.paymentApplications.map((app) => {
                  const st = orderStatusMeta(app.status);
                  return (
                    <tr key={app.id}>
                      <td className="px-4 py-3 font-medium text-[#101828]">
                        {app.businessName}
                      </td>
                      <td className="px-4 py-3 text-[#475467]">{app.businessType}</td>
                      <td className="px-4 py-3">
                        <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                        {formatDateTime(app.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[#101828]">
          Transaksi Terverifikasi
        </h2>
        {store.transactions.length === 0 ? (
          <EmptyState
            title="Belum ada transaksi tercatat"
            description="Transaksi aktual akan muncul setelah webhook provider pembayaran resmi terhubung dan terverifikasi."
          />
        ) : (
          <div className="surface-card overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
                <tr>
                  <th className="px-4 py-3">Referensi</th>
                  <th className="px-4 py-3">Nominal</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Waktu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {store.transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="px-4 py-3 font-medium text-[#101828] tabular-nums">
                      {tx.referenceCode}
                    </td>
                    <td className="px-4 py-3 tabular-nums">
                      {formatRupiah(tx.amountIdr)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={orderStatusMeta(tx.status).tone}>
                        {orderStatusMeta(tx.status).label}
                      </StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                      {formatDateTime(tx.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
