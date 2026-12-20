import { requireUser } from "@/lib/auth";
import { EmptyState } from "@/components/EmptyState";
import { Receipt } from "lucide-react";

export default async function PaymentTransactionsPage() {
  await requireUser("/dashboard/payment/transactions");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Payment Transactions
        </h1>
        <p className="text-sm text-[#475467]">
          Monitoring transaksi pembayaran yang telah diverifikasi webhook server.
        </p>
      </div>
      <EmptyState
        title="Belum ada transaksi pembayaran"
        description="Transaksi akan tampil otomatis setelah pengajuan merchant aktif dan webhook provider pembayaran resmi terhubung."
        actionLabel="Ajukan Integrasi Payment"
        actionHref="/dashboard/payment/applications"
        icon={<Receipt className="h-5 w-5" aria-hidden="true" />}
      />
    </div>
  );
}
