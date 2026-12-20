"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StatusBadge, accessTypeLabel } from "./StatusBadge";
import { useToast } from "./ToastProvider";
import type { ServiceDef } from "@/lib/types";

export function AdminServicesClient({
  initialServices,
}: {
  initialServices: ServiceDef[];
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [services, setServices] = useState(initialServices);
  const [editing, setEditing] = useState<ServiceDef | null>(null);
  const [saving, setSaving] = useState(false);

  async function toggleActive(svc: ServiceDef) {
    try {
      const res = await fetch("/api/admin/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: svc.slug, isActive: !svc.isActive }),
      });
      if (!res.ok) {
        pushToast("error", "Gagal mengubah status layanan.");
        return;
      }
      setServices((prev) =>
        prev.map((s) => (s.slug === svc.slug ? { ...s, isActive: !s.isActive } : s))
      );
      pushToast("success", `Status ${svc.name} diperbarui.`);
      router.refresh();
    } catch {
      pushToast("error", "Gangguan koneksi.");
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: editing.slug,
          name: editing.name,
          shortDesc: editing.shortDesc,
          description: editing.description,
          waTemplate: editing.waTemplate ?? "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal menyimpan perubahan.");
      } else {
        setServices((prev) =>
          prev.map((s) => (s.slug === editing.slug ? data.service : s))
        );
        setEditing(null);
        pushToast("success", "Informasi layanan dan template WhatsApp diperbarui.");
        router.refresh();
      }
    } catch {
      pushToast("error", "Gangguan koneksi.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
            <tr>
              <th className="px-4 py-3">Layanan</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Jalur Akses</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {services.map((svc) => {
              const badge = accessTypeLabel(svc.accessType);
              return (
                <tr key={svc.slug}>
                  <td className="px-4 py-3 font-medium text-[#101828]">{svc.name}</td>
                  <td className="px-4 py-3 text-[#475467]">{svc.categoryName}</td>
                  <td className="px-4 py-3">
                    <StatusBadge tone={badge.tone}>{badge.label}</StatusBadge>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge tone={svc.isActive ? "ok" : "neutral"}>
                      {svc.isActive ? "Aktif" : "Nonaktif"}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => setEditing({ ...svc })}
                      className="btn-secondary min-h-[34px] px-3 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleActive(svc)}
                      className="btn-secondary min-h-[34px] px-3 text-xs"
                    >
                      {svc.isActive ? "Nonaktifkan" : "Aktifkan"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {editing && (
        <form onSubmit={handleSaveEdit} className="surface-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#101828]">
              Edit Layanan: {editing.slug}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="btn-secondary min-h-[36px] px-3 text-xs"
            >
              Batal
            </button>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="esvc-name" className="block text-sm font-medium text-[#101828]">
              Nama Layanan
            </label>
            <input
              id="esvc-name"
              type="text"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="esvc-short" className="block text-sm font-medium text-[#101828]">
              Deskripsi Singkat
            </label>
            <textarea
              id="esvc-short"
              rows={2}
              value={editing.shortDesc}
              onChange={(e) => setEditing({ ...editing, shortDesc: e.target.value })}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="esvc-desc" className="block text-sm font-medium text-[#101828]">
              Deskripsi Lengkap
            </label>
            <textarea
              id="esvc-desc"
              rows={3}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="field-input"
            />
          </div>
          {editing.orderMethod === "WHATSAPP_FORM" && (
            <div className="space-y-1.5">
              <label htmlFor="esvc-wa" className="block text-sm font-medium text-[#101828]">
                Template Pesan WhatsApp
              </label>
              <textarea
                id="esvc-wa"
                rows={4}
                value={editing.waTemplate ?? ""}
                onChange={(e) => setEditing({ ...editing, waTemplate: e.target.value })}
                className="field-input font-mono text-xs"
              />
              <p className="text-xs text-[#667085]">
                Gunakan placeholder <code>{"{{fields}}"}</code> untuk menyisipkan seluruh
                jawaban formulir pelanggan secara otomatis.
              </p>
            </div>
          )}
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? "Menyimpan..." : "Simpan Perubahan Layanan"}
          </button>
        </form>
      )}
    </div>
  );
}
