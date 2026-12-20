import { requireAdmin } from "@/lib/auth";
import { otpProviderAdapter } from "@/lib/providers";
import { readStore } from "@/lib/store";
import { formatDateTime } from "@/lib/format";
import { EmptyState } from "@/components/EmptyState";
import { StatusBadge, orderStatusMeta } from "@/components/StatusBadge";

export default async function AdminOtpPage() {
  await requireAdmin();
  const store = readStore();
  const configured = otpProviderAdapter.isConfigured();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-[#101828]">Manajemen OTP</h1>
          <p className="text-sm text-[#475467]">
            Status koneksi provider OTP resmi dan daftar pesanan guest OTP.
          </p>
        </div>
        <StatusBadge tone={configured ? "ok" : "warn"}>
          {configured ? "Provider OTP Terhubung" : "Provider Belum Dikonfigurasi"}
        </StatusBadge>
      </div>

      {store.otpOrders.length === 0 ? (
        <EmptyState
          title="Belum ada pesanan OTP"
          description="Pesanan yang dibuat pengunjung melalui /otp akan tercatat di sini beserta status alokasi dan kebijakan refund."
        />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
              <tr>
                <th className="px-4 py-3">Kode Order</th>
                <th className="px-4 py-3">Pemesan</th>
                <th className="px-4 py-3">Layanan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Dibuat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {store.otpOrders.map((ord) => {
                const st = orderStatusMeta(ord.status);
                return (
                  <tr key={ord.id}>
                    <td className="px-4 py-3 font-medium text-[#101828] tabular-nums">
                      {ord.orderCode}
                    </td>
                    <td className="px-4 py-3 text-[#475467]">{ord.customerName}</td>
                    <td className="px-4 py-3 text-[#475467]">
                      {ord.platformName} ({ord.countryName})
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
