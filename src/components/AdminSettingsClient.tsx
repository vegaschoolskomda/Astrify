"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "./ToastProvider";
import type { PublicSiteSettings } from "@/lib/types";

export function AdminSettingsClient({
  initialSettings,
}: {
  initialSettings: PublicSiteSettings;
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [form, setForm] = useState(initialSettings);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal menyimpan pengaturan.");
      } else {
        setForm(data.settings);
        pushToast("success", "Pengaturan platform diperbarui.");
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
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="set-brand" className="block text-sm font-medium text-[#101828]">
            Nama Platform
          </label>
          <input
            id="set-brand"
            type="text"
            value={form.brandName}
            onChange={(e) => setForm({ ...form, brandName: e.target.value })}
            className="field-input"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="set-wa" className="block text-sm font-medium text-[#101828]">
            Nomor WhatsApp Tujuan Formulir
          </label>
          <input
            id="set-wa"
            type="tel"
            value={form.whatsappNumber}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            className="field-input tabular-nums"
          />
          <p className="text-xs text-[#667085]">
            Format 08... otomatis dinormalisasi ke 62... saat disimpan.
          </p>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="set-email" className="block text-sm font-medium text-[#101828]">
            Email Kontak
          </label>
          <input
            id="set-email"
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            className="field-input"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="set-loc" className="block text-sm font-medium text-[#101828]">
            Lokasi
          </label>
          <input
            id="set-loc"
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="field-input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="set-slogan" className="block text-sm font-medium text-[#101828]">
          Slogan Utama
        </label>
        <input
          id="set-slogan"
          type="text"
          value={form.slogan}
          onChange={(e) => setForm({ ...form, slogan: e.target.value })}
          className="field-input"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="set-statement" className="block text-sm font-medium text-[#101828]">
          Brand Statement
        </label>
        <input
          id="set-statement"
          type="text"
          value={form.brandStatement}
          onChange={(e) => setForm({ ...form, brandStatement: e.target.value })}
          className="field-input"
        />
      </div>

      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Menyimpan..." : "Simpan Pengaturan"}
      </button>
    </form>
  );
}
