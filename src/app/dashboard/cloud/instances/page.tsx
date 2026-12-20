import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { CloudInstancesClient } from "@/components/CloudInstancesClient";

export default async function CloudInstancesPage() {
  const user = await requireUser("/dashboard/cloud/instances");
  const instances = readStore().cloudInstances.filter((c) => c.userId === user.id);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Cloud Instances</h1>
        <p className="text-sm text-[#475467]">
          Ajukan dan pantau status instance Web Hosting, VPS, atau server aplikasi.
        </p>
      </div>
      <CloudInstancesClient initialInstances={instances} />
    </div>
  );
}
