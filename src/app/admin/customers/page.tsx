import { requireAdmin, toSessionUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { AdminCustomersClient } from "@/components/AdminCustomersClient";

export default async function AdminCustomersPage() {
  const admin = await requireAdmin();
  const users = readStore().users.map(toSessionUser);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Data Pelanggan</h1>
        <p className="text-sm text-[#475467]">
          Kelola status aktif akun pelanggan Astrify.
        </p>
      </div>
      <AdminCustomersClient initialUsers={users} currentAdminId={admin.id} />
    </div>
  );
}
