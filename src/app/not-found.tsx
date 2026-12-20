import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      <header className="border-b border-[#E5E7EB] bg-white">
        <div className="container-page flex h-16 items-center">
          <BrandLogo href="/" />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-20">
        <div className="surface-card max-w-md w-full p-8 text-center space-y-4">
          <p className="text-sm font-semibold text-[#0667C2] tabular-nums">404</p>
          <h1 className="text-2xl font-semibold text-[#101828]">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-sm leading-relaxed text-[#475467]">
            Tautan yang kamu tuju sudah dipindahkan atau tidak tersedia di Astrify.
          </p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
            <Link href="/" className="btn-primary">
              Kembali ke Beranda
            </Link>
            <Link href="/services" className="btn-secondary">
              Lihat Layanan
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
