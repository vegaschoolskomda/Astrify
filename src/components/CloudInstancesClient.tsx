"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Server } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { StatusBadge, orderStatusMeta } from "./StatusBadge";
import { EmptyState } from "./EmptyState";
import { useToast } from "./ToastProvider";
import type { StoredCloudInstance } from "@/lib/types";

export function CloudInstancesClient({
  initialInstances,
}: {
  initialInstances: StoredCloudInstance[];
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [instances, setInstances] = useState(initialInstances);
  const [name, setName] = useState("");
  const [serviceKind, setServiceKind] = useState("VPS");
  const [region, setRegion] = useState("id-jakarta");
  const [packageName, setPackageName] = useState("VPS / Cloud Server");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/dashboard/cloud/instances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, serviceKind, region, packageName }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal mengirim permintaan server.");
      } else {
        setInstances((prev) => [data.instance, ...prev]);
        setName("");
        pushToast("success", "Permintaan cloud instance tersimpan (Pending).");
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
          Ajukan Instance Cloud Baru
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="cld-name" className="block text-sm font-medium text-[#101828]">
              Hostname / nama instance
            </label>
            <input
              id="cld-name"
              type="text"
              required
              placeholder="Contoh: app-prod-01"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cld-kind" className="block text-sm font-medium text-[#101828]">
              Jenis layanan
            </label>
            <select
              id="cld-kind"
              value={serviceKind}
              onChange={(e) => setServiceKind(e.target.value)}
              className="field-input"
            >
              <option value="Web Hosting">Web Hosting</option>
              <option value="VPS">VPS</option>
              <option value="Application Hosting">Application Hosting</option>
              <option value="Database Hosting">Database Hosting</option>
              <option value="Cloud Server">Cloud Server</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cld-region" className="block text-sm font-medium text-[#101828]">
              Region
            </label>
            <select
              id="cld-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="field-input"
            >
              <option value="id-jakarta">Indonesia (Jakarta)</option>
              <option value="sg-singapore">Singapore</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cld-pkg" className="block text-sm font-medium text-[#101828]">
              Paket pilihan
            </label>
            <input
              id="cld-pkg"
              type="text"
              required
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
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
          title="Belum ada instance cloud"
          description="Isi formulir di atas untuk mencatat kebutuhan Web Hosting atau VPS pada akun ini."
          icon={<Server className="h-5 w-5" aria-hidden="true" />}
        />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Region</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Dibuat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {instances.map((c) => {
                const st = orderStatusMeta(c.status);
                return (
                  <tr key={c.id}>
                    <td className="px-4 py-3 font-medium text-[#101828]">{c.name}</td>
                    <td className="px-4 py-3 text-[#475467]">{c.serviceKind}</td>
                    <td className="px-4 py-3 text-[#475467]">{c.region}</td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                      {formatDateTime(c.createdAt)}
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
