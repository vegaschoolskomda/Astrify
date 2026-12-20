import { requireUser } from "@/lib/auth";
import { EmptyState } from "@/components/EmptyState";
import { CreditCard } from "lucide-react";

export default async function CloudBillingPage() {
  await requireUser("/dashboard/cloud/billing");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Cloud Billing</h1>
        <p className="text-sm text-[#475467]">
          Tagihan aktif dan riwayat perpanjangan server Astrify Cloud.
        </p>
      </div>
      <EmptyState
        title="Belum ada tagihan cloud"
        description="Tagihan akan dibuat secara transparan setelah instance disetujui dan tarif provider resmi aktif."
        actionLabel="Ajukan Cloud Instance"
        actionHref="/dashboard/cloud/instances"
        icon={<CreditCard className="h-5 w-5" aria-hidden="true" />}
      />
    </div>
  );
}
