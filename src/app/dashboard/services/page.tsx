import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { StatusBadge } from "@/components/StatusBadge";

export default async function DashboardServicesPage() {
  const user = await requireUser("/dashboard/services");
  const store = readStore();

  const modules = [
    {
      name: "Astrify Router",
      href: "/dashboard/router",
      count: store.apiKeys.filter((k) => k.userId === user.id && k.isActive).length,
      unit: "API key aktif",
      desc: "Akses API AI dengan harga Rupiah dan monitoring permintaan.",
    },
    {
      name: "Astrify Bot",
      href: "/dashboard/bot",
      count: store.botInstances.filter((b) => b.userId === user.id).length,
      unit: "instance bot",
      desc: "Pengelolaan Personal, Group, dan Store Bot WhatsApp.",
    },
    {
      name: "Astrify Payment",
      href: "/dashboard/payment",
      count: store.paymentApplications.filter((p) => p.userId === user.id).length,
      unit: "pengajuan integrasi",
      desc: "Pengajuan merchant resmi dan monitoring status pembayaran.",
    },
    {
      name: "Astrify Cloud",
      href: "/dashboard/cloud",
      count: store.cloudInstances.filter((c) => c.userId === user.id).length,
      unit: "instance cloud",
      desc: "Permintaan Web Hosting, VPS, dan pemantauan billing.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Layanan Saya</h1>
        <p className="text-sm text-[#475467]">
          Seluruh modul berbasis akun yang terhubung dengan satu akun Astrify.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {modules.map((m) => (
          <div key={m.name} className="surface-card flex flex-col justify-between p-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#101828]">{m.name}</h2>
                <StatusBadge tone={m.count > 0 ? "ok" : "neutral"}>
                  <span className="tabular-nums">{m.count}</span>&nbsp;{m.unit}
                </StatusBadge>
              </div>
              <p className="text-sm text-[#475467]">{m.desc}</p>
            </div>
            <Link href={m.href} className="btn-secondary w-full sm:w-auto self-start">
              Kelola {m.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
