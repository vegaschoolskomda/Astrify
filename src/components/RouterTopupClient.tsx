"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { formatRupiah } from "@/lib/format";

export function RouterTopupClient({
  currentBalance,
  paymentConfigured,
}: {
  currentBalance: number;
  paymentConfigured: boolean;
}) {
  const [amount, setAmount] = useState("10000");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "err" | "warn"; text: string } | null>(
    null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const num = Number(amount);
    if (!Number.isInteger(num) || num < 1000) {
      setFeedback({ kind: "err", text: "Minimal top up saldo adalah Rp1.000." });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/dashboard/router/topup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountIdr: num }),
      });
      const data = await res.json();
      setFeedback({
        kind: res.status === 503 ? "warn" : "err",
        text: data.message ?? data.error ?? "Payment gateway belum aktif.",
      });
    } catch {
      setFeedback({ kind: "err", text: "Gangguan jaringan saat memproses permintaan." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="surface-card p-6 space-y-5 lg:col-span-7">
        {!paymentConfigured && (
          <div className="flex items-start gap-2.5 rounded-[8px] border border-[#FEDF89] bg-[#FFFAEB] p-3.5 text-sm text-[#7A2E0E]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Provider pembayaran resmi belum dikonfigurasi di server. Saldo tidak akan
              diubah dari sisi frontend.
            </span>
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="topup-amount" className="block text-sm font-medium text-[#101828]">
            Nominal Top Up (Rupiah)
          </label>
          <input
            id="topup-amount"
            type="number"
            min={1000}
            step={1000}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="field-input tabular-nums"
          />
          <p className="text-xs text-[#667085]">Top up mulai dari Rp1.000.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[1000, 10000, 25000, 50000, 100000].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(String(val))}
              className="btn-secondary min-h-[38px] px-3 text-xs tabular-nums"
            >
              {formatRupiah(val)}
            </button>
          ))}
        </div>

        {feedback && (
          <div
            role="alert"
            className={`rounded-[8px] border px-4 py-3 text-sm ${
              feedback.kind === "warn"
                ? "border-[#FEDF89] bg-[#FFFAEB] text-[#7A2E0E]"
                : "border-[#FECDCA] bg-[#FEF3F2] text-[#B42318]"
            }`}
          >
            {feedback.text}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Memeriksa Gateway..." : "Lanjut ke Pembayaran"}
        </button>
      </form>

      <div className="surface-card p-6 space-y-3 lg:col-span-5">
        <p className="text-xs font-medium text-[#667085]">Saldo Saat Ini</p>
        <p className="text-2xl font-semibold text-[#101828] tabular-nums">
          {formatRupiah(currentBalance)}
        </p>
        <p className="text-xs leading-relaxed text-[#475467]">
          Penambahan saldo hanya diproses melalui webhook pembayaran yang
          tanda tangannya terverifikasi di server.
        </p>
      </div>
    </div>
  );
}
