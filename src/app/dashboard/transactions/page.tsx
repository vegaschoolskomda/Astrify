import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { EmptyState } from "@/components/EmptyState";
import { StatusBadge, orderStatusMeta } from "@/components/StatusBadge";

export default async function DashboardTransactionsPage() {
  const user = await requireUser("/dashboard/transactions");
  const transactions = readStore().transactions.filter((t) => t.userId === user.id);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Riwayat Transaksi</h1>
        <p className="text-sm text-[#475467]">
          Hanya menampilkan transaksi yang diverifikasi langsung oleh backend Astrify.
        </p>
      </div>

      {transactions.length === 0 ? (
        <EmptyState
          title="Belum ada transaksi tercatat"
          description="Astrify tidak menampilkan transaksi simulasi. Transaksi aktual akan tercatat setelah payment gateway resmi terkonfigurasi dan terverifikasi webhook."
        />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
              <tr>
                <th className="px-4 py-3">Referensi</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Nominal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {transactions.map((tx) => {
                const st = orderStatusMeta(tx.status);
                return (
                  <tr key={tx.id}>
                    <td className="px-4 py-3 font-medium text-[#101828] tabular-nums">
                      {tx.referenceCode}
                    </td>
                    <td className="px-4 py-3 text-[#475467]">{tx.type}</td>
                    <td className="px-4 py-3 text-[#101828] tabular-nums">
                      {formatRupiah(tx.amountIdr)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                      {formatDateTime(tx.createdAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
