"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal memproses permintaan.");
      } else {
        setResult(data.message);
      }
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card p-6 md:p-8 space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Lupa Password</h1>
        <p className="text-sm text-[#475467]">
          Masukkan email terdaftar untuk mengajukan reset password.
        </p>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-[8px] border border-[#FECDCA] bg-[#FEF3F2] px-3.5 py-2.5 text-sm text-[#B42318]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div role="status" className="flex items-start gap-2 rounded-[8px] border border-[#ABEFC6] bg-[#ECFDF3] px-3.5 py-2.5 text-sm text-[#067647]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{result}</span>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="forgot-email" className="block text-sm font-medium text-[#101828]">
          Email
        </label>
        <input
          id="forgot-email"
          type="email"
          required
          placeholder="email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field-input"
        />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Mengirim..." : "Kirim Permintaan Reset"}
      </button>

      <p className="text-center text-sm text-[#475467]">
        <Link href="/login" className="font-medium text-[#0667C2] hover:underline">
          Kembali ke halaman masuk
        </Link>
      </p>
    </form>
  );
}
