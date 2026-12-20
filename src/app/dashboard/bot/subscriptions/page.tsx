import { requireUser } from "@/lib/auth";
import { EmptyState } from "@/components/EmptyState";
import { CreditCard } from "lucide-react";

export default async function BotSubscriptionsPage() {
  await requireUser("/dashboard/bot/subscriptions");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Bot Subscriptions</h1>
        <p className="text-sm text-[#475467]">
          Informasi masa aktif dan perpanjangan langganan bot WhatsApp.
        </p>
      </div>
      <EmptyState
        title="Belum ada langganan bot aktif"
        description="Langganan akan muncul setelah pengajuan instance disetujui dan pembayaran terverifikasi provider resmi."
        actionLabel="Ajukan Instance Bot"
        actionHref="/dashboard/bot/instances"
        icon={<CreditCard className="h-5 w-5" aria-hidden="true" />}
      />
    </div>
  );
}
