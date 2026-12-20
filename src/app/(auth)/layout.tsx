import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      <header className="border-b border-[#E5E7EB] bg-white">
        <div className="container-page flex h-16 items-center justify-between">
          <BrandLogo href="/" />
          <Link
            href="/services"
            className="text-sm font-medium text-[#475467] hover:text-[#101828]"
          >
            Kembali ke Layanan
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
