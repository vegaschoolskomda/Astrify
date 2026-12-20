"use client";

import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, AlertCircle } from "lucide-react";
import { formatWhatsappDisplay } from "@/lib/format";
import {
  buildWhatsAppClickToChatUrl,
  buildWhatsAppMessageFromEntries,
} from "@/lib/whatsapp";
import type { ServiceDef } from "@/lib/types";
import { useToast } from "./ToastProvider";

export function ServiceOrderForm({
  service,
  destinationWhatsapp,
}: {
  service: ServiceDef;
  destinationWhatsapp: string;
}) {
  const { pushToast } = useToast();
  const fields = useMemo(() => service.formFields ?? [], [service.formFields]);
  const [selectedPackage, setSelectedPackage] = useState<string>(
    service.packages[0]?.slug ?? ""
  );
  const [values, setValues] = useState<Record<string, string>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [draftResult, setDraftResult] = useState<{
    orderCode: string;
    waMessage: string;
    whatsappUrl: string;
    notice: string;
  } | null>(null);

  const liveEntries = useMemo(() => {
    const entries: Array<{ label: string; value: string }> = [];
    const pkg = service.packages.find((p) => p.slug === selectedPackage);
    if (pkg) {
      entries.push({ label: "Pilihan jalur / paket", value: pkg.name });
    }
    for (const f of fields) {
      const val = (values[f.name] ?? "").trim();
      if (val) {
        entries.push({ label: f.label, value: val });
      }
    }
    return entries;
  }, [fields, selectedPackage, service.packages, values]);

  const liveMessage = useMemo(
    () =>
      buildWhatsAppMessageFromEntries({
        serviceName: service.name,
        template: service.waTemplate,
        entries: liveEntries,
      }),
    [liveEntries, service.name, service.waTemplate]
  );

  const directPreviewUrl = useMemo(
    () => buildWhatsAppClickToChatUrl(destinationWhatsapp, liveMessage),
    [destinationWhatsapp, liveMessage]
  );

  function handleChange(name: string, nextValue: string) {
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    setGlobalError(null);
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      pushToast("success", "Pesan WhatsApp berhasil disalin.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast("error", "Tidak dapat menyalin teks otomatis.");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setGlobalError(null);

    const localErrors: Record<string, string> = {};
    for (const f of fields) {
      const val = (values[f.name] ?? "").trim();
      if (f.required && !val) {
        localErrors[f.name] = `${f.label} wajib diisi.`;
      } else if (f.type === "tel" && val) {
        const digits = val.replace(/\D/g, "");
        if (digits.length < 9 || digits.length > 15) {
          localErrors[f.name] = "Masukkan nomor WhatsApp yang valid (9-15 digit).";
        }
      }
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setGlobalError("Mohon lengkapi seluruh kolom wajib sebelum melanjutkan.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/orders/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceSlug: service.slug,
          packageSlug: selectedPackage || undefined,
          values,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setGlobalError(data.error ?? "Gagal memproses formulir pemesanan.");
        setSubmitting(false);
        return;
      }

      setDraftResult({
        orderCode: data.orderCode,
        waMessage: data.waMessage,
        whatsappUrl: data.whatsappUrl,
        notice: data.notice,
      });
      pushToast("success", "Draf pesan WhatsApp siap dikirim.");

      // Open WhatsApp Click-to-Chat in a new tab with the exact form message
      window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setGlobalError(
        "Terjadi gangguan jaringan. Kamu tetap dapat membuka tautan WhatsApp dari pratinjau pesan."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="surface-card p-6 md:p-8 space-y-6"
        >
          <div className="space-y-1.5 border-b border-[#E5E7EB] pb-5">
            <h2 className="text-xl font-semibold text-[#101828]">
              {service.formTitle ?? `Formulir ${service.name}`}
            </h2>
            <p className="text-sm leading-relaxed text-[#475467]">
              {service.formDescription ??
                "Isi detail proyek sesuai kebutuhanmu. Pesan WhatsApp disusun otomatis dari seluruh jawaban."}
            </p>
          </div>

          {service.packages.length > 0 && (
            <fieldset className="space-y-2.5">
              <legend className="text-sm font-medium text-[#101828]">
                Pilih jalur atau paket
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.packages.map((pkg) => {
                  const active = selectedPackage === pkg.slug;
                  return (
                    <label
                      key={pkg.slug}
                      className={`flex min-h-[52px] items-start gap-2.5 rounded-[8px] border p-3 text-sm transition-colors ${
                        active
                          ? "border-[#0667C2] bg-[#EEF6FF] text-[#101828]"
                          : "border-[#E5E7EB] bg-white text-[#475467] hover:border-[#98A2B3]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="packageSlug"
                        value={pkg.slug}
                        checked={active}
                        onChange={() => setSelectedPackage(pkg.slug)}
                        className="mt-1 accent-[#0667C2]"
                      />
                      <span className="flex-1">
                        <span className="block font-medium text-[#101828]">
                          {pkg.name}
                        </span>
                        <span className="block text-xs text-[#667085]">
                          {pkg.priceLabel}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="space-y-4">
            {fields.map((field) => {
              const id = `field-${service.slug}-${field.name}`;
              const error = fieldErrors[field.name];
              const value = values[field.name] ?? "";

              return (
                <div key={field.name} className="space-y-1.5">
                  <label
                    htmlFor={id}
                    className="block text-sm font-medium text-[#101828]"
                  >
                    {field.label}
                    {field.required ? (
                      <span className="ml-1 text-[#B42318]" aria-hidden="true">
                        *
                      </span>
                    ) : (
                      <span className="ml-1.5 text-xs font-normal text-[#667085]">
                        (opsional)
                      </span>
                    )}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      id={id}
                      name={field.name}
                      rows={3}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={value}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? `${id}-error` : undefined}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className="field-input resize-y"
                    />
                  ) : field.type === "select" ? (
                    <select
                      id={id}
                      name={field.name}
                      required={field.required}
                      value={value}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? `${id}-error` : undefined}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className="field-input"
                    >
                      <option value="">{field.placeholder}</option>
                      {(field.options ?? []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={id}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={value}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? `${id}-error` : undefined}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className="field-input"
                    />
                  )}

                  {error && (
                    <p
                      id={`${id}-error`}
                      className="text-xs font-medium text-[#B42318]"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {globalError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-[8px] border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{globalError}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full sm:w-auto"
            >
              {submitting ? "Menyiapkan Pesan..." : "Lanjut ke WhatsApp"}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-[#667085] tabular-nums">
              Tujuan: {formatWhatsappDisplay(destinationWhatsapp)}
            </span>
          </div>

          {draftResult && (
            <div className="rounded-[10px] border border-[#FEDF89] bg-[#FFFAEB] p-4 space-y-3">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#101828]">
                  Draf Konsultasi Siap ({draftResult.orderCode})
                </p>
                <p className="text-xs leading-relaxed text-[#7A2E0E]">
                  {draftResult.notice}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={draftResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark"
                >
                  Buka WhatsApp Sekarang
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(draftResult.waMessage)}
                  className="btn-secondary"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Salin Pesan
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      <aside className="lg:col-span-5">
        <div className="surface-card sticky top-24 p-6 space-y-4">
          <div className="space-y-1 border-b border-[#E5E7EB] pb-4">
            <h3 className="text-base font-semibold text-[#101828]">
              Pratinjau Pesan WhatsApp
            </h3>
            <p className="text-xs leading-relaxed text-[#667085]">
              Pesan di bawah ini tersusun otomatis sesuai isian formulirmu agar kamu
              tidak perlu mengetik ulang di WhatsApp.
            </p>
          </div>

          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-words rounded-[8px] border border-[#E5E7EB] bg-[#F7F8FA] p-4 font-sans text-sm leading-relaxed text-[#101828]">
            {draftResult?.waMessage ?? liveMessage}
          </pre>

          <div className="flex items-center justify-between gap-2 text-xs text-[#667085]">
            <span className="tabular-nums">
              Nomor resmi: {formatWhatsappDisplay(destinationWhatsapp)}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(draftResult?.waMessage ?? liveMessage)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] px-2.5 font-medium text-[#0667C2] hover:bg-[#EEF6FF]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Salin
            </button>
          </div>

          <p className="rounded-[8px] bg-[#F7F8FA] px-3.5 py-2.5 text-xs leading-relaxed text-[#475467]">
            Membuka WhatsApp tidak otomatis mengirim pesan. Status pesanan tetap
            berupa draf konsultasi hingga kamu menekan tombol Send di WhatsApp dan
            tim Astrify mengonfirmasi.
          </p>

          {draftResult === null && liveEntries.length > 1 && (
            <a
              href={directPreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full"
            >
              Pratinjau Tautan WhatsApp
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
