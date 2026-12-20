"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, ShieldCheck, CheckCircle2, Copy, Check } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { useToast } from "./ToastProvider";
import type { OtpServiceOption } from "@/lib/types";

export function OtpOrderClient({
  options,
  otpConfigured,
  paymentConfigured,
}: {
  options: OtpServiceOption[];
  otpConfigured: boolean;
  paymentConfigured: boolean;
}) {
  const { pushToast } = useToast();
  const [selectedId, setSelectedId] = useState(options[0]?.id ?? "");
  const [customerName, setCustomerName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [created, setCreated] = useState<{
    orderCode: string;
    trackingUrl: string;
    notice: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (customerName.trim().length < 2) {
      setError("Masukkan nama pemesan minimal 2 karakter.");
      return;
    }
    if (!selectedId) {
      setError("Pilih layanan OTP terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/otp/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          optionId: selectedId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal membuat pesanan OTP.");
      } else {
        setCreated({
          orderCode: data.orderCode,
          trackingUrl: data.trackingUrl,
          notice: data.notice,
        });
        pushToast("success", `Pesanan ${data.orderCode} dibuat.`);
      }
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyUrl() {
    if (!created) return;
    try {
      const fullUrl = `${window.location.origin}${created.trackingUrl}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      pushToast("success", "Tautan pelacakan disalin.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast("error", "Gagal menyalin tautan.");
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-6">
        {(!otpConfigured || !paymentConfigured) && (
          <div className="flex items-start gap-2.5 rounded-[10px] border border-[#FEDF89] bg-[#FFFAEB] p-4 text-sm text-[#7A2E0E]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-semibold text-[#101828]">
                Provider OTP atau Payment Gateway belum dikonfigurasi
              </p>
              <p className="text-xs leading-relaxed">
                Sistem tetap dapat membuat draf pesanan dan tautan tracking bertoken aman
                untuk pengujian alur, tetapi tidak ada tagihan dana maupun alokasi nomor
                virtual nyata yang dilakukan sampai kredensial provider resmi aktif.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="surface-card p-6 md:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#101828]">
              Guest Checkout (Tanpa Login)
            </h2>
            <p className="text-sm text-[#475467]">
              Cukup masukkan nama pemesan dan pilih opsi layanan yang tersedia.
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="otp-name" className="block text-sm font-medium text-[#101828]">
              Nama pelanggan
            </label>
            <input
              id="otp-name"
              type="text"
              required
              placeholder="Nama kamu"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="field-input"
            />
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-medium text-[#101828]">
              Pilih layanan dan opsi nomor
            </legend>
            <div className="space-y-2.5">
              {options.map((opt) => {
                const active = selectedId === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-start justify-between gap-4 rounded-[10px] border p-4 transition-colors ${
                      active
                        ? "border-[#0667C2] bg-[#EEF6FF]"
                        : "border-[#E5E7EB] bg-white hover:border-[#98A2B3]"
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="otpOption"
                        value={opt.id}
                        checked={active}
                        onChange={() => setSelectedId(opt.id)}
                        className="mt-1 accent-[#0667C2]"
                      />
                      <span className="space-y-0.5">
                        <span className="block text-sm font-semibold text-[#101828]">
                          {opt.platform} ({opt.countryName})
                        </span>
                        <span className="block text-xs text-[#667085]">
                          {opt.note}
                        </span>
                      </span>
                    </span>
                    <StatusBadge tone={opt.available ? "ok" : "warn"}>
                      {opt.priceLabel}
                    </StatusBadge>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {error && (
            <div role="alert" className="rounded-[8px] border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]">
              {error}
            </div>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
            {submitting ? "Membuat Draf Pesanan..." : "Buat Pesanan & Tautan Tracking"}
          </button>

          {created && (
            <div className="rounded-[10px] border border-[#ABEFC6] bg-[#ECFDF3] p-4 space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#067647]" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#101828]">
                    Pesanan Dibuat: <span className="tabular-nums">{created.orderCode}</span>
                  </p>
                  <p className="text-xs leading-relaxed text-[#067647]">
                    {created.notice}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={created.trackingUrl} className="btn-dark">
                  Buka Halaman Tracking
                </Link>
                <button type="button" onClick={handleCopyUrl} className="btn-secondary">
                  {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  {copied ? "Tersalin" : "Salin Tautan Rahasia"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      <aside className="lg:col-span-5 space-y-4">
        <div className="surface-card p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#0667C2]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[#101828]">
              Keamanan, Batas Waktu & Refund
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#475467]">
            <li>
              Halaman pelacakan wajib menyertakan token acak rahasia, bukan hanya kode
              pesanan yang mudah ditebak.
            </li>
            <li>
              Alokasi nomor hanya dilakukan melalui provider sah dan untuk penggunaan
              yang diizinkan ketentuan platform tujuan.
            </li>
            <li>
              Jika pembayaran terverifikasi tetapi nomor gagal dialokasikan atau OTP
              tidak diterima hingga batas waktu habis, pesanan berstatus Failed/Expired
              dan mengikuti kebijakan pengembalian dana.
            </li>
          </ul>
        </div>

        <div className="surface-card p-6 space-y-3">
          <h3 className="text-sm font-semibold text-[#101828]">
            Siklus Status Pesanan OTP
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              "Pending Payment",
              "Paid",
              "Number Allocated",
              "Waiting OTP",
              "OTP Received",
              "Completed",
              "Expired",
              "Failed",
              "Refunded",
            ].map((status) => (
              <StatusBadge key={status} tone="neutral">
                {status}
              </StatusBadge>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
