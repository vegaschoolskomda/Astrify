"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ToastProvider";
import type { SessionUser } from "@/lib/types";

export function ProfileFormClient({ user }: { user: SessionUser }) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [name, setName] = useState(user.name);
  const [whatsapp, setWhatsapp] = useState(user.whatsapp ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/dashboard/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          whatsapp,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal menyimpan profil.");
      } else {
        pushToast("success", "Profil berhasil diperbarui.");
        setCurrentPassword("");
        setNewPassword("");
        router.refresh();
      }
    } catch {
      pushToast("error", "Gangguan koneksi saat memperbarui profil.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card max-w-2xl p-6 space-y-5">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="prof-name" className="block text-sm font-medium text-[#101828]">
            Nama lengkap
          </label>
          <input
            id="prof-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field-input"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="prof-email" className="block text-sm font-medium text-[#101828]">
            Email akun
          </label>
          <input
            id="prof-email"
            type="email"
            disabled
            value={user.email}
            className="field-input bg-[#F7F8FA] text-[#667085]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="prof-wa" className="block text-sm font-medium text-[#101828]">
            Nomor WhatsApp
          </label>
          <input
            id="prof-wa"
            type="tel"
            placeholder="Contoh: 081234567890"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="field-input"
          />
        </div>
      </div>

      <div className="border-t border-[#E5E7EB] pt-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#101828]">
          Ubah Password (opsional)
        </h2>
        <div className="space-y-1.5">
          <label htmlFor="prof-cur" className="block text-sm font-medium text-[#101828]">
            Password saat ini
          </label>
          <input
            id="prof-cur"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="field-input"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="prof-new" className="block text-sm font-medium text-[#101828]">
            Password baru
          </label>
          <input
            id="prof-new"
            type="password"
            placeholder="Minimal 8 karakter"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="field-input"
          />
        </div>
      </div>

      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
    </form>
  );
}
