import { requireAdmin } from "@/lib/auth";
import { getFaqs } from "@/lib/store";
import { AdminFaqClient } from "@/components/AdminFaqClient";

export default async function AdminFaqPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Manajemen FAQ</h1>
        <p className="text-sm text-[#475467]">
          Kelola daftar pertanyaan yang tampil di halaman utama Astrify.
        </p>
      </div>
      <AdminFaqClient initialFaqs={getFaqs()} />
    </div>
  );
}
