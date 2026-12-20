import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { BotInstancesClient } from "@/components/BotInstancesClient";

export default async function BotInstancesPage() {
  const user = await requireUser("/dashboard/bot/instances");
  const instances = readStore().botInstances.filter((b) => b.userId === user.id);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Bot Instances</h1>
        <p className="text-sm text-[#475467]">
          Ajukan dan pantau konfigurasi instance Personal, Group, atau Store Bot.
        </p>
      </div>
      <BotInstancesClient initialInstances={instances} />
    </div>
  );
}
