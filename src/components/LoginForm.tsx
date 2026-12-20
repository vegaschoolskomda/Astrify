"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { sanitizeRedirectPath } from "@/lib/format";
import { useToast } from "@/components/ToastProvider";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { pushToast } = useToast();
  const nextPath = sanitizeRedirectPath(searchParams.get("next"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Email atau password tidak sesuai.");
        setLoading(false);
        return;
      }
      pushToast("success", `Selamat datang kembali, ${data.user.name}.`);
      const destination =
        data.user.role === "ADMIN" && nextPath === "/dashboard"
          ? "/admin"
          : nextPath;
      router.push(destination);
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card p-6 md:p-8 space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Masuk ke Akun Astrify
        </h1>
        <p className="text-sm text-[#475467]">
          Satu akun untuk mengelola Router, Bot, Payment, dan Cloud.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[8px] border border-[#FECDCA] bg-[#FEF3F2] px-3.5 py-2.5 text-sm text-[#B42318]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block text-sm font-medium text-[#101828]">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field-input"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="login-password" className="block text-sm font-medium text-[#101828]">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-[#0667C2] hover:underline"
            >
              Lupa password?
            </Link>
          </div>
          <input
            id="login-password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Masukkan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field-input"
          />
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Memproses..." : "Masuk"}
      </button>

      <p className="text-center text-sm text-[#475467]">
        Belum memiliki akun?{" "}
        <Link href="/register" className="font-medium text-[#0667C2] hover:underline">
          Daftar akun
        </Link>
      </p>
    </form>
  );
}
