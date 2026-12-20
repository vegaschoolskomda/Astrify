"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { StatusBadge, orderStatusMeta } from "./StatusBadge";
import { EmptyState } from "./EmptyState";
import { useToast } from "./ToastProvider";
import type { StoredPaymentApp } from "@/lib/types";

export function PaymentApplicationsClient({
  initialApps,
}: {
  initialApps: StoredPaymentApp[];
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [apps, setApps] = useState(initialApps);
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/dashboard/payment/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          businessType,
          websiteUrl,
          contactPhone,
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal mengirim pengajuan.");
      } else {
        setApps((prev) => [data.application, ...prev]);
        setBusinessName("");
        setBusinessType("");
        setWebsiteUrl("");
        setContactPhone("");
        setDescription("");
        pushToast("success", "Pengajuan integrasi pembayaran berhasil dicatat.");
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
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-[#101828]">
            Ajukan Integrasi Pembayaran Resmi
          </h2>
          <p className="text-xs leading-relaxed text-[#667085]">
            Astrify hanya memfasilitasi integrasi melalui provider pembayaran resmi
            dengan proses verifikasi merchant sesuai ketentuan yang berlaku.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="pay-biz" className="block text-sm font-medium text-[#101828]">
              Nama bisnis / aplikasi
            </label>
            <input
              id="pay-biz"
              type="text"
              required
              placeholder="Nama usaha atau produk"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pay-type" className="block text-sm font-medium text-[#101828]">
              Bidang usaha
            </label>
            <input
              id="pay-type"
              type="text"
              required
              placeholder="Contoh: Toko online, SaaS, Jasa"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pay-phone" className="block text-sm font-medium text-[#101828]">
              Nomor kontak bisnis
            </label>
            <input
              id="pay-phone"
              type="tel"
              required
              placeholder="Contoh: 081234567890"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pay-url" className="block text-sm font-medium text-[#101828]">
              Website / tautan aplikasi <span className="text-xs font-normal text-[#667085]">(opsional)</span>
            </label>
            <input
              id="pay-url"
              type="url"
              placeholder="https://example.com"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              className="field-input"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="pay-desc" className="block text-sm font-medium text-[#101828]">
            Kebutuhan integrasi
          </label>
          <textarea
            id="pay-desc"
            rows={3}
            required
            placeholder="Jelaskan alur pembayaran yang ingin diintegrasikan"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="field-input resize-y"
          />
        </div>

        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? "Mengirim..." : "Kirim Pengajuan"}
        </button>
      </form>

      {apps.length === 0 ? (
        <EmptyState
          title="Belum ada pengajuan integrasi"
          description="Isi formulir di atas untuk mengajukan integrasi pembayaran resmi pada aplikasimu."
          icon={<FileText className="h-5 w-5" aria-hidden="true" />}
        />
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
              <tr>
                <th className="px-4 py-3">Bisnis</th>
                <th className="px-4 py-3">Bidang</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Diajukan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {apps.map((app) => {
                const st = orderStatusMeta(app.status);
                return (
                  <tr key={app.id}>
                    <td className="px-4 py-3 font-medium text-[#101828]">
                      {app.businessName}
                    </td>
                    <td className="px-4 py-3 text-[#475467]">{app.businessType}</td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={st.tone}>{st.label}</StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                      {formatDateTime(app.createdAt)}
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
