"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "./ToastProvider";
import type { PublicSiteSettings } from "@/lib/types";

export function AdminContentClient({
  initialSettings,
}: {
  initialSettings: PublicSiteSettings;
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [heroTitle, setHeroTitle] = useState(initialSettings.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(initialSettings.heroSubtitle);
  const [announcementBanner, setAnnouncementBanner] = useState(
    initialSettings.announcementBanner
  );
  const [announcementEnabled, setAnnouncementEnabled] = useState(
    initialSettings.announcementEnabled
  );
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          heroTitle,
          heroSubtitle,
          announcementBanner,
          announcementEnabled,
        }),
      });
      if (!res.ok) {
        pushToast("error", "Gagal menyimpan konten website.");
      } else {
        pushToast("success", "Konten homepage dan banner diperbarui.");
        router.refresh();
      }
    } catch {
      pushToast("error", "Gangguan koneksi.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card max-w-3xl p-6 space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="cnt-title" className="block text-sm font-medium text-[#101828]">
          Judul Hero Homepage
        </label>
        <input
          id="cnt-title"
          type="text"
          value={heroTitle}
          onChange={(e) => setHeroTitle(e.target.value)}
          className="field-input"
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="cnt-sub" className="block text-sm font-medium text-[#101828]">
          Subjudul Hero Homepage
        </label>
        <textarea
          id="cnt-sub"
          rows={3}
          value={heroSubtitle}
          onChange={(e) => setHeroSubtitle(e.target.value)}
          className="field-input resize-y"
        />
      </div>
      <div className="border-t border-[#E5E7EB] pt-5 space-y-3">
        <label className="flex items-center gap-2.5 text-sm font-medium text-[#101828]">
          <input
            type="checkbox"
            checked={announcementEnabled}
            onChange={(e) => setAnnouncementEnabled(e.target.checked)}
            className="h-4 w-4 accent-[#0667C2]"
          />
          Aktifkan banner pengumuman di bagian atas website
        </label>
        <div className="space-y-1.5">
          <label htmlFor="cnt-banner" className="block text-sm font-medium text-[#101828]">
            Teks Banner
          </label>
          <input
            id="cnt-banner"
            type="text"
            placeholder="Contoh: Layanan WhatsApp aktif Senin-Sabtu 09.00-21.00 WIB"
            value={announcementBanner}
            onChange={(e) => setAnnouncementBanner(e.target.value)}
            className="field-input"
          />
        </div>
      </div>
      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Menyimpan..." : "Simpan Konten"}
      </button>
    </form>
  );
}
