import { requireAdmin } from "@/lib/auth";
import { getPublicSettings } from "@/lib/store";
import { AdminContentClient } from "@/components/AdminContentClient";

export default async function AdminContentPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Konten Website</h1>
        <p className="text-sm text-[#475467]">
          Perbarui judul hero, subjudul homepage, dan banner pengumuman platform.
        </p>
      </div>
      <AdminContentClient initialSettings={getPublicSettings()} />
    </div>
  );
}
