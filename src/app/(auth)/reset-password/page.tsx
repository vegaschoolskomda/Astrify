"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";

function ResetPasswordInner() {
  const searchParams = useSearchParams();
  const [token, setToken] = useState(searchParams.get("token") ?? "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal memperbarui password.");
      } else {
        setResult(data.message);
        setPassword("");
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
        <h1 className="text-2xl font-semibold text-[#101828]">Reset Password</h1>
        <p className="text-sm text-[#475467]">
          Masukkan token reset dan password barumu.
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

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="rst-token" className="block text-sm font-medium text-[#101828]">
            Token Reset
          </label>
          <input
            id="rst-token"
            type="text"
            required
            placeholder="Tempel token reset"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="field-input"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="rst-pass" className="block text-sm font-medium text-[#101828]">
            Password Baru
          </label>
          <input
            id="rst-pass"
            type="password"
            required
            minLength={8}
            placeholder="Minimal 8 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field-input"
          />
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Menyimpan..." : "Simpan Password Baru"}
      </button>

      <p className="text-center text-sm text-[#475467]">
        <Link href="/login" className="font-medium text-[#0667C2] hover:underline">
          Kembali ke halaman masuk
        </Link>
      </p>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="surface-card p-8 text-sm text-[#667085]">Memuat...</div>}>
      <ResetPasswordInner />
    </Suspense>
  );
}
