import { requireUser } from "@/lib/auth";
import { paymentProviderAdapter } from "@/lib/providers";
import { RouterTopupClient } from "@/components/RouterTopupClient";

export default async function RouterTopupPage() {
  const user = await requireUser("/dashboard/router/topup");
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Top Up Saldo Router
        </h1>
        <p className="text-sm text-[#475467]">
          Isi saldo Astrify Router dalam Rupiah mulai dari Rp1.000.
        </p>
      </div>
      <RouterTopupClient
        currentBalance={user.routerBalanceIdr}
        paymentConfigured={paymentProviderAdapter.isConfigured()}
      />
    </div>
  );
}
