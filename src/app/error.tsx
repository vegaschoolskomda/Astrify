"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center px-5 py-20">
      <div className="surface-card max-w-md w-full p-8 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Terjadi Kendala
        </h1>
        <p className="text-sm leading-relaxed text-[#475467]">
          Halaman gagal dimuat dengan normal. Coba muat ulang atau kembali ke beranda.
        </p>
        <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
          <button type="button" onClick={() => reset()} className="btn-primary">
            Coba Lagi
          </button>
          <Link href="/" className="btn-secondary">
            Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
