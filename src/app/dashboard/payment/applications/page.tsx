import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { PaymentApplicationsClient } from "@/components/PaymentApplicationsClient";

export default async function PaymentApplicationsPage() {
  const user = await requireUser("/dashboard/payment/applications");
  const apps = readStore().paymentApplications.filter((p) => p.userId === user.id);
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Payment Applications
        </h1>
        <p className="text-sm text-[#475467]">
          Ajukan kebutuhan integrasi pembayaran dan pantau status peninjauannya.
        </p>
      </div>
      <PaymentApplicationsClient initialApps={apps} />
    </div>
  );
}
