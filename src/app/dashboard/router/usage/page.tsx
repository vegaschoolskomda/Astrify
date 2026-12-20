import { requireUser } from "@/lib/auth";
import { EmptyState } from "@/components/EmptyState";
import { Activity } from "lucide-react";

export default async function RouterUsagePage() {
  await requireUser("/dashboard/router/usage");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Usage Monitoring & Request Logs
        </h1>
        <p className="text-sm text-[#475467]">
          Catatan pemakaian token dan biaya Rupiah per permintaan API.
        </p>
      </div>
      <EmptyState
        title="Belum ada log permintaan"
        description="Log pemakaian hanya dicatat dari panggilan nyata setelah upstream AI_ROUTER_API_KEY dikonfigurasi dan digunakan."
        actionLabel="Kelola API Keys"
        actionHref="/dashboard/router/api-keys"
        icon={<Activity className="h-5 w-5" aria-hidden="true" />}
      />
    </div>
  );
}
