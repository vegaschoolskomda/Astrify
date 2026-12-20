"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

export default function RegisterForm() {
  const router = useRouter();
  const { pushToast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, whatsapp, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal mendaftar akun.");
        setLoading(false);
        return;
      }
      pushToast("success", "Akun Astrify berhasil dibuat.");
      router.push(data.user.role === "ADMIN" ? "/admin" : "/dashboard");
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
          Buat Akun Astrify
        </h1>
        <p className="text-sm text-[#475467]">
          Gunakan satu akun untuk Router, Bot, Payment, dan Cloud.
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
          <label htmlFor="reg-name" className="block text-sm font-medium text-[#101828]">
            Nama lengkap
          </label>
          <input
            id="reg-name"
            type="text"
            required
            placeholder="Nama kamu"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field-input"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="reg-email" className="block text-sm font-medium text-[#101828]">
            Email
          </label>
          <input
            id="reg-email"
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
          <label htmlFor="reg-wa" className="block text-sm font-medium text-[#101828]">
            Nomor WhatsApp <span className="text-xs font-normal text-[#667085]">(opsional)</span>
          </label>
          <input
            id="reg-wa"
            type="tel"
            placeholder="Contoh: 081234567890"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="field-input"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="reg-password" className="block text-sm font-medium text-[#101828]">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Minimal 8 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field-input"
          />
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Membuat Akun..." : "Daftar Akun"}
      </button>

      <p className="text-center text-sm text-[#475467]">
        Sudah punya akun?{" "}
        <Link href="/login" className="font-medium text-[#0667C2] hover:underline">
          Masuk di sini
        </Link>
      </p>
    </form>
  );
}
