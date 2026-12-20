import { requireAdmin } from "@/lib/auth";
import { getPublicSettings } from "@/lib/store";
import { AdminSettingsClient } from "@/components/AdminSettingsClient";

export default async function AdminSettingsPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Pengaturan Platform
        </h1>
        <p className="text-sm text-[#475467]">
          Konfigurasi identitas brand, nomor WhatsApp resmi tujuan formulir, email,
          dan informasi lokasi.
        </p>
      </div>
      <AdminSettingsClient initialSettings={getPublicSettings()} />
    </div>
  );
}
