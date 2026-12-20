import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { AdminServicesClient } from "@/components/AdminServicesClient";

export default async function AdminServicesPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Manajemen Layanan</h1>
        <p className="text-sm text-[#475467]">
          Ubah informasi layanan, status publikasi, dan template pesan WhatsApp tanpa
          mengedit kode.
        </p>
      </div>
      <AdminServicesClient initialServices={readStore().services} />
    </div>
  );
}
