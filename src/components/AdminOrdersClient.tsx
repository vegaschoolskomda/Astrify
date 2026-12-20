"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDateTime } from "@/lib/format";
import { StatusBadge, orderStatusMeta } from "./StatusBadge";
import { EmptyState } from "./EmptyState";
import { useToast } from "./ToastProvider";
import type { StoredOrder } from "@/lib/types";

export function AdminOrdersClient({
  initialOrders,
}: {
  initialOrders: StoredOrder[];
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [orders, setOrders] = useState(initialOrders);

  async function updateStatus(orderCode: string, status: string) {
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderCode,
          status,
          confirmedByAdmin: status !== "CONSULTATION_DRAFT",
        }),
      });
      if (!res.ok) {
        pushToast("error", "Gagal memperbarui status pesanan.");
        return;
      }
      setOrders((prev) =>
        prev.map((o) =>
          o.orderCode === orderCode ? { ...o, status, confirmedByAdmin: status !== "CONSULTATION_DRAFT" } : o
        )
      );
      pushToast("success", `Status ${orderCode} diperbarui.`);
      router.refresh();
    } catch {
      pushToast("error", "Gangguan koneksi.");
    }
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        title="Belum ada pesanan masuk"
        description="Draf konsultasi WhatsApp dan pesanan layanan yang dikirim pengunjung akan muncul di tabel ini."
      />
    );
  }

  return (
    <div className="surface-card overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
          <tr>
            <th className="px-4 py-3">Kode</th>
            <th className="px-4 py-3">Pelanggan</th>
            <th className="px-4 py-3">Layanan</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Waktu</th>
            <th className="px-4 py-3">Ubah Status</th>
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
                <td className="px-4 py-3">
                  <p className="font-medium text-[#101828]">{ord.customerName}</p>
                  <p className="text-xs text-[#667085] tabular-nums">
                    {ord.customerPhone ?? "-"}
                  </p>
                </td>
                <td className="px-4 py-3 text-[#475467]">{ord.serviceName}</td>
                <td className="px-4 py-3">
                  <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                </td>
                <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                  {formatDateTime(ord.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <label htmlFor={`st-${ord.id}`} className="sr-only">
                    Status untuk {ord.orderCode}
                  </label>
                  <select
                    id={`st-${ord.id}`}
                    value={ord.status}
                    onChange={(e) => updateStatus(ord.orderCode, e.target.value)}
                    className="min-h-[36px] rounded-[6px] border border-[#D0D5DD] bg-white px-2.5 text-xs text-[#101828]"
                  >
                    <option value="CONSULTATION_DRAFT">Draf Konsultasi</option>
                    <option value="IN_PROGRESS">Diproses</option>
                    <option value="COMPLETED">Selesai</option>
                    <option value="CANCELLED">Dibatalkan</option>
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
