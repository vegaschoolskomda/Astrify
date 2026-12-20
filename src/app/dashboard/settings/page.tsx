import { requireUser } from "@/lib/auth";
import { StatusBadge } from "@/components/StatusBadge";

export default async function DashboardSettingsPage() {
  const user = await requireUser("/dashboard/settings");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Pengaturan Akun</h1>
        <p className="text-sm text-[#475467]">
          Ringkasan status keamanan dan hak akses akun.
        </p>
      </div>

      <div className="surface-card max-w-2xl divide-y divide-[#E5E7EB]">
        <div className="flex items-center justify-between gap-4 p-5">
          <div>
            <p className="text-sm font-medium text-[#101828]">Role Akun</p>
            <p className="text-xs text-[#667085]">
              Pembatasan akses dashboard divalidasi di sisi server.
            </p>
          </div>
          <StatusBadge tone="blue">{user.role}</StatusBadge>
        </div>
        <div className="flex items-center justify-between gap-4 p-5">
          <div>
            <p className="text-sm font-medium text-[#101828]">Status Session</p>
            <p className="text-xs text-[#667085]">
              Menggunakan cookie HttpOnly dengan SameSite=Lax dan token SHA-256.
            </p>
          </div>
          <StatusBadge tone="ok">Aktif</StatusBadge>
        </div>
      </div>
    </div>
  );
}
