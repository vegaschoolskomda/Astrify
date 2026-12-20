import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { EmptyState } from "@/components/EmptyState";
import { StatusBadge, orderStatusMeta } from "@/components/StatusBadge";

export default async function DashboardOrdersPage() {
  const user = await requireUser("/dashboard/orders");
  const orders = readStore().orders.filter((o) => o.userId === user.id);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Pesanan Saya</h1>
        <p className="text-sm text-[#475467]">
          Riwayat pesanan yang terhubung dengan akun ini.
        </p>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          title="Belum ada pesanan pada akun ini"
          description="Pesanan layanan profesional tanpa login dikirim sebagai draf WhatsApp dan tidak melekat ke akun kecuali dikonfirmasi administrator."
          actionLabel="Jelajahi Layanan"
          actionHref="/services"
        />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
              <tr>
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Layanan</th>
                <th className="px-4 py-3">Nominal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {orders.map((ord) => {
                const st = orderStatusMeta(ord.status);
                return (
                  <tr key={ord.id}>
                    <td className="px-4 py-3 font-medium text-[#101828] tabular-nums">
                      {ord.orderCode}
                    </td>
                    <td className="px-4 py-3 text-[#475467]">{ord.serviceName}</td>
                    <td className="px-4 py-3 text-[#101828] tabular-nums">
                      {ord.amountIdr > 0 ? formatRupiah(ord.amountIdr) : "Konsultasi"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                      {formatDateTime(ord.createdAt)}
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
