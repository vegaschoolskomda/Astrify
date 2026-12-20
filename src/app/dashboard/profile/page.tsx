import { requireUser } from "@/lib/auth";
import { ProfileFormClient } from "@/components/ProfileFormClient";

export default async function DashboardProfilePage() {
  const user = await requireUser("/dashboard/profile");
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Profil Akun</h1>
        <p className="text-sm text-[#475467]">
          Perbarui nama, nomor WhatsApp, dan password akun Astrify milikmu.
        </p>
      </div>
      <ProfileFormClient user={user} />
    </div>
  );
}
