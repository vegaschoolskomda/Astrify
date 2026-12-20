"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { SessionUser } from "@/lib/types";

const NAV_ITEMS = [
  { label: "Layanan", href: "/services" },
  { label: "Astrify OTP", href: "/otp" },
  { label: "Tentang", href: "/about" },
  { label: "Kontak", href: "/contact" },
];

export function PublicNavbar({
  user,
  announcement,
}: {
  user: SessionUser | null;
  announcement?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white">
      {announcement && (
        <div className="bg-[#101828] px-4 py-2 text-center text-xs text-white">
          {announcement}
        </div>
      )}
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <BrandLogo href="/" />

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[40px] items-center rounded-[8px] px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#EEF6FF] text-[#0667C2]"
                    : "text-[#475467] hover:bg-[#F7F8FA] hover:text-[#101828]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link href="/admin" className="btn-secondary">
                  Admin Panel
                </Link>
              )}
              <Link href="/dashboard" className="btn-primary">
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-secondary">
                Masuk
              </Link>
              <Link href="/register" className="btn-primary">
                Buat Akun
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-public-nav"
          aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#E5E7EB] text-[#101828] hover:bg-[#F7F8FA] md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-public-nav"
          className="border-t border-[#E5E7EB] bg-white px-5 py-4 md:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium ${
                    active
                      ? "bg-[#EEF6FF] text-[#0667C2]"
                      : "text-[#101828] hover:bg-[#F7F8FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#E5E7EB] pt-4">
            {user ? (
              <>
                {user.role === "ADMIN" && (
                  <Link href="/admin" className="btn-secondary w-full">
                    Admin Panel
                  </Link>
                )}
                <Link href="/dashboard" className="btn-primary w-full">
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-secondary w-full">
                  Masuk
                </Link>
                <Link href="/register" className="btn-primary w-full">
                  Buat Akun
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
