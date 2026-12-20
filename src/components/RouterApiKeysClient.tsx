"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Check, Trash2, KeyRound } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";
import { EmptyState } from "./EmptyState";
import { useToast } from "./ToastProvider";

interface SafeApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  isActive: boolean;
  lastUsedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
}

export function RouterApiKeysClient({ initialKeys }: { initialKeys: SafeApiKey[] }) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [keys, setKeys] = useState<SafeApiKey[]>(initialKeys);
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [newPlainKey, setNewPlainKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/dashboard/router/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal membuat API key.");
      } else {
        setKeys((prev) => [
          {
            ...data.key,
            lastUsedAt: null,
            revokedAt: null,
          },
          ...prev,
        ]);
        setNewPlainKey(data.plainKey);
        setName("");
        pushToast("success", "API key baru berhasil dibuat.");
        router.refresh();
      }
    } catch {
      pushToast("error", "Gangguan koneksi saat membuat API key.");
    } finally {
      setCreating(false);
    }
  }

  async function handleRevoke(id: string) {
    try {
      const res = await fetch(`/api/dashboard/router/api-keys?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        pushToast("error", "Gagal mencabut API key.");
        return;
      }
      setKeys((prev) =>
        prev.map((k) =>
          k.id === id ? { ...k, isActive: false, revokedAt: new Date().toISOString() } : k
        )
      );
      pushToast("info", "API key telah dicabut.");
      router.refresh();
    } catch {
      pushToast("error", "Gangguan koneksi.");
    }
  }

  async function copyPlainKey() {
    if (!newPlainKey) return;
    try {
      await navigator.clipboard.writeText(newPlainKey);
      setCopied(true);
      pushToast("success", "API key disalin ke clipboard.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast("error", "Tidak dapat menyalin API key.");
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleCreate} className="surface-card p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-[#101828]">Buat API Key Baru</h2>
          <p className="text-xs text-[#667085]">
            Server hanya menyimpan hash SHA-256. Nilai penuh hanya ditampilkan satu kali
            saat pembuatan.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="key-name" className="sr-only">
              Nama API key
            </label>
            <input
              id="key-name"
              type="text"
              required
              placeholder="Contoh: Aplikasi Web Internal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field-input"
            />
          </div>
          <button type="submit" disabled={creating} className="btn-primary shrink-0">
            {creating ? "Membuat..." : "Buat API Key"}
          </button>
        </div>

        {newPlainKey && (
          <div className="rounded-[8px] border border-[#FEDF89] bg-[#FFFAEB] p-4 space-y-2">
            <p className="text-xs font-semibold text-[#101828]">
              Salin API key ini sekarang (tidak akan ditampilkan lagi):
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <code className="flex-1 overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#101828]">
                {newPlainKey}
              </code>
              <button type="button" onClick={copyPlainKey} className="btn-secondary shrink-0">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Tersalin" : "Salin"}
              </button>
            </div>
          </div>
        )}
      </form>

      {keys.length === 0 ? (
        <EmptyState
          title="Belum ada API key"
          description="Buat API key pertamamu di atas untuk mempersiapkan integrasi aplikasi dengan Astrify Router."
          icon={<KeyRound className="h-5 w-5" aria-hidden="true" />}
        />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Prefix</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Dibuat</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {keys.map((k) => (
                <tr key={k.id}>
                  <td className="px-4 py-3 font-medium text-[#101828]">{k.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#475467]">
                    {k.keyPrefix}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge tone={k.isActive ? "ok" : "neutral"}>
                      {k.isActive ? "Aktif" : "Dicabut"}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                    {formatDateTime(k.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {k.isActive ? (
                      <button
                        type="button"
                        onClick={() => handleRevoke(k.id)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] border border-[#FECDCA] bg-white px-3 text-xs font-medium text-[#B42318] hover:bg-[#FEF3F2]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Cabut
                      </button>
                    ) : (
                      <span className="text-xs text-[#667085]">Nonaktif</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
