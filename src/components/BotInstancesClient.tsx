"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageSquare } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { StatusBadge, orderStatusMeta } from "./StatusBadge";
import { EmptyState } from "./EmptyState";
import { useToast } from "./ToastProvider";
import type { StoredBotInstance } from "@/lib/types";

export function BotInstancesClient({
  initialInstances,
}: {
  initialInstances: StoredBotInstance[];
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [instances, setInstances] = useState(initialInstances);
  const [name, setName] = useState("");
  const [botType, setBotType] = useState<"PERSONAL" | "GROUP" | "STORE">("STORE");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/dashboard/bot/instances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, botType, phoneNumber, webhookUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal mengirim pengajuan bot.");
      } else {
        setInstances((prev) => [data.instance, ...prev]);
        setName("");
        setPhoneNumber("");
        setWebhookUrl("");
        pushToast("success", "Permintaan instance bot tersimpan (Pending).");
        router.refresh();
      }
    } catch {
      pushToast("error", "Gangguan koneksi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="surface-card p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#101828]">
          Ajukan Instance Bot Baru
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="bot-name" className="block text-sm font-medium text-[#101828]">
              Nama instance
            </label>
            <input
              id="bot-name"
              type="text"
              required
              placeholder="Contoh: Bot CS Toko"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="bot-type" className="block text-sm font-medium text-[#101828]">
              Jenis bot
            </label>
            <select
              id="bot-type"
              value={botType}
              onChange={(e) =>
                setBotType(e.target.value as "PERSONAL" | "GROUP" | "STORE")
              }
              className="field-input"
            >
              <option value="PERSONAL">Personal Bot</option>
              <option value="GROUP">Group Bot</option>
              <option value="STORE">Store Bot</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="bot-phone" className="block text-sm font-medium text-[#101828]">
              Nomor WhatsApp <span className="text-xs font-normal text-[#667085]">(opsional)</span>
            </label>
            <input
              id="bot-phone"
              type="tel"
              placeholder="Contoh: 081234567890"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="bot-hook" className="block text-sm font-medium text-[#101828]">
              Webhook URL <span className="text-xs font-normal text-[#667085]">(opsional)</span>
            </label>
            <input
              id="bot-hook"
              type="url"
              placeholder="https://example.com/webhook"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="field-input"
            />
          </div>
        </div>
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? "Menyimpan..." : "Kirim Permintaan Instance"}
        </button>
      </form>

      {instances.length === 0 ? (
        <EmptyState
          title="Belum ada instance bot"
          description="Isi formulir di atas untuk mencatat permintaan Personal Bot, Group Bot, atau Store Bot."
          icon={<MessageSquare className="h-5 w-5" aria-hidden="true" />}
        />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Dibuat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {instances.map((b) => {
                const st = orderStatusMeta(b.status);
                return (
                  <tr key={b.id}>
                    <td className="px-4 py-3 font-medium text-[#101828]">{b.name}</td>
                    <td className="px-4 py-3 text-[#475467]">{b.botType}</td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                      {formatDateTime(b.createdAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
