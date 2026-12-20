import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { AdminOrdersClient } from "@/components/AdminOrdersClient";

export default async function AdminOrdersPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Manajemen Pesanan</h1>
        <p className="text-sm text-[#475467]">
          Pesanan dari formulir WhatsApp dimulai sebagai Draf Konsultasi dan baru
          terkonfirmasi setelah ditindaklanjuti admin.
        </p>
      </div>
      <AdminOrdersClient initialOrders={readStore().orders} />
    </div>
  );
}
