"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Grid2x2,
  ClipboardList,
  Receipt,
  User,
  Settings,
  KeyRound,
  Activity,
  Wallet,
  MessageSquare,
  QrCode,
  FileText,
  Server,
  CreditCard,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Shield,
  Users,
  Layers,
  Package,
  HelpCircle,
  Smartphone,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useToast } from "./ToastProvider";
import type { SessionUser } from "@/lib/types";

export interface NavItem {
  label: string;
  href: string;
  icon: NavIconKey;
  exact?: boolean;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export type NavIconKey =
  | "dashboard"
  | "grid"
  | "orders"
  | "receipt"
  | "user"
  | "settings"
  | "key"
  | "activity"
  | "wallet"
  | "bot"
  | "qr"
  | "file"
  | "server"
  | "billing"
  | "shield"
  | "users"
  | "layers"
  | "package"
  | "faq"
  | "otp";

function NavIcon({ icon }: { icon: NavIconKey }) {
  const cls = "h-[18px] w-[18px] shrink-0";
  const props = { className: cls, "aria-hidden": true as const, strokeWidth: 1.75 };
  switch (icon) {
    case "dashboard":
      return <LayoutDashboard {...props} />;
    case "grid":
      return <Grid2x2 {...props} />;
    case "orders":
      return <ClipboardList {...props} />;
    case "receipt":
      return <Receipt {...props} />;
    case "user":
      return <User {...props} />;
    case "settings":
      return <Settings {...props} />;
    case "key":
      return <KeyRound {...props} />;
    case "activity":
      return <Activity {...props} />;
    case "wallet":
      return <Wallet {...props} />;
    case "bot":
      return <MessageSquare {...props} />;
    case "qr":
      return <QrCode {...props} />;
    case "file":
      return <FileText {...props} />;
    case "server":
      return <Server {...props} />;
    case "billing":
      return <CreditCard {...props} />;
    case "shield":
      return <Shield {...props} />;
    case "users":
      return <Users {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "package":
      return <Package {...props} />;
    case "faq":
      return <HelpCircle {...props} />;
    case "otp":
      return <Smartphone {...props} />;
  }
}

export const CUSTOMER_NAV_GROUPS: NavGroup[] = [
  {
    label: "Akun",
    items: [
      { label: "Ringkasan", href: "/dashboard", icon: "dashboard", exact: true },
      { label: "Layanan Saya", href: "/dashboard/services", icon: "grid" },
      { label: "Pesanan", href: "/dashboard/orders", icon: "orders" },
      { label: "Transaksi", href: "/dashboard/transactions", icon: "receipt" },
    ],
  },
  {
    label: "Astrify Router",
    items: [
      { label: "Overview Router", href: "/dashboard/router", icon: "activity", exact: true },
      { label: "API Keys", href: "/dashboard/router/api-keys", icon: "key" },
      { label: "Usage Logs", href: "/dashboard/router/usage", icon: "file" },
      { label: "Top Up Saldo", href: "/dashboard/router/topup", icon: "wallet" },
    ],
  },
  {
    label: "Astrify Bot",
    items: [
      { label: "Overview Bot", href: "/dashboard/bot", icon: "bot", exact: true },
      { label: "Instances", href: "/dashboard/bot/instances", icon: "server" },
      { label: "Subscriptions", href: "/dashboard/bot/subscriptions", icon: "billing" },
    ],
  },
  {
    label: "Astrify Payment",
    items: [
      { label: "Overview Payment", href: "/dashboard/payment", icon: "qr", exact: true },
      { label: "Applications", href: "/dashboard/payment/applications", icon: "file" },
      { label: "Transactions", href: "/dashboard/payment/transactions", icon: "receipt" },
    ],
  },
  {
    label: "Astrify Cloud",
    items: [
      { label: "Overview Cloud", href: "/dashboard/cloud", icon: "server", exact: true },
      { label: "Instances", href: "/dashboard/cloud/instances", icon: "layers" },
      { label: "Billing", href: "/dashboard/cloud/billing", icon: "billing" },
    ],
  },
  {
    label: "Pengaturan",
    items: [
      { label: "Profil", href: "/dashboard/profile", icon: "user" },
      { label: "Pengaturan", href: "/dashboard/settings", icon: "settings" },
    ],
  },
];

export const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    label: "Operasional",
    items: [
      { label: "Ringkasan Admin", href: "/admin", icon: "dashboard", exact: true },
      { label: "Pesanan", href: "/admin/orders", icon: "orders" },
      { label: "Pelanggan", href: "/admin/customers", icon: "users" },
      { label: "Pembayaran", href: "/admin/payments", icon: "receipt" },
      { label: "Astrify OTP", href: "/admin/otp", icon: "otp" },
    ],
  },
  {
    label: "Katalog",
    items: [
      { label: "Layanan", href: "/admin/services", icon: "grid" },
      { label: "Kategori", href: "/admin/categories", icon: "layers" },
      { label: "Paket & Harga", href: "/admin/packages", icon: "package" },
    ],
  },
  {
    label: "Konten & Sistem",
    items: [
      { label: "Konten Website", href: "/admin/content", icon: "file" },
      { label: "FAQ", href: "/admin/faq", icon: "faq" },
      { label: "Pengaturan Platform", href: "/admin/settings", icon: "settings" },
    ],
  },
];

export function DashboardShell({
  user,
  groups,
  title,
  switchHref,
  switchLabel,
  children,
}: {
  user: SessionUser;
  groups: NavGroup[];
  title: string;
  switchHref?: string;
  switchLabel?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { pushToast } = useToast();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileOpen]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      pushToast("info", "Kamu telah keluar dari akun.");
      router.push("/");
      router.refresh();
    } catch {
      pushToast("error", "Gagal keluar. Coba lagi.");
      setLoggingOut(false);
    }
  }

  function renderNav(isCompact: boolean) {
    return (
      <nav aria-label={title} className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((group) => (
          <div key={group.label} className="space-y-1">
            {!isCompact && (
              <p className="px-3 pb-1 text-xs font-medium text-[#667085]">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = item.exact
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={isCompact ? item.label : undefined}
                      aria-label={isCompact ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex min-h-[40px] items-center gap-2.5 rounded-[8px] px-3 text-sm transition-colors ${
                        active
                          ? "bg-[#EEF6FF] font-semibold text-[#0667C2] ring-1 ring-inset ring-[#BFDBFE]"
                          : "font-medium text-[#475467] hover:bg-[#F7F8FA] hover:text-[#101828]"
                      } ${isCompact ? "justify-center px-0" : ""}`}
                    >
                      <NavIcon icon={item.icon} />
                      {!isCompact && <span className="truncate">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex md:flex-col md:sticky md:top-0 md:h-screen border-r border-[#E5E7EB] bg-white transition-[width] duration-150 ${
          collapsed ? "w-[72px]" : "w-[260px]"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#E5E7EB] px-4">
          {!collapsed && <BrandLogo href="/" />}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#475467] hover:bg-[#F7F8FA] hover:text-[#101828]"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>

        {renderNav(collapsed)}

        <div className="border-t border-[#E5E7EB] p-3 space-y-2">
          {switchHref && switchLabel && !collapsed && (
            <Link
              href={switchHref}
              className="flex min-h-[38px] items-center gap-2 rounded-[8px] border border-[#E5E7EB] px-3 text-xs font-medium text-[#101828] hover:bg-[#F7F8FA]"
            >
              <Shield className="h-4 w-4 text-[#0667C2]" aria-hidden="true" />
              <span>{switchLabel}</span>
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            aria-label="Keluar dari akun"
            className={`flex min-h-[40px] w-full items-center gap-2.5 rounded-[8px] px-3 text-sm font-medium text-[#475467] hover:bg-[#FEF3F2] hover:text-[#B42318] transition-colors ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            {!collapsed && <span>{loggingOut ? "Keluar..." : "Keluar"}</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`Menu ${title}`}
        >
          <div
            className="absolute inset-0 bg-[#101828]/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex h-full w-[280px] max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-[#E5E7EB] px-4">
              <BrandLogo href="/" />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  mobileTriggerRef.current?.focus();
                }}
                aria-label="Tutup menu navigasi"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-[#101828] hover:bg-[#F7F8FA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            {renderNav(false)}
            <div className="border-t border-[#E5E7EB] p-3 space-y-2">
              {switchHref && switchLabel && (
                <Link href={switchHref} className="btn-secondary w-full">
                  {switchLabel}
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="btn-secondary w-full text-[#B42318]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {loggingOut ? "Keluar..." : "Keluar"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-4 md:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Buka menu sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E7EB] text-[#101828] hover:bg-[#F7F8FA] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <p className="truncate text-sm font-semibold text-[#101828]">{title}</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/services"
              className="hidden sm:inline-flex min-h-[36px] items-center rounded-[8px] px-3 text-xs font-medium text-[#475467] hover:bg-[#F7F8FA] hover:text-[#101828]"
            >
              Katalog Publik
            </Link>
            <div className="text-right min-w-0">
              <p className="truncate text-sm font-medium text-[#101828]">
                {user.name}
              </p>
              <p className="truncate text-xs text-[#667085]">{user.role}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">
          <div className="mx-auto max-w-6xl space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
