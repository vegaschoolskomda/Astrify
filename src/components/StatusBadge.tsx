import { cn } from "@/lib/format";

type BadgeTone = "neutral" | "blue" | "ok" | "warn" | "err" | "dark";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-[#F2F4F7] text-[#344054] border-[#E5E7EB]",
  blue: "bg-[#EEF6FF] text-[#0667C2] border-[#BFDBFE]",
  ok: "bg-[#ECFDF3] text-[#067647] border-[#ABEFC6]",
  warn: "bg-[#FFFAEB] text-[#B54708] border-[#FEDF89]",
  err: "bg-[#FEF3F2] text-[#B42318] border-[#FECDCA]",
  dark: "bg-[#101828] text-white border-[#101828]",
};

export function StatusBadge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[6px] border px-2 py-0.5 text-xs font-medium leading-5 whitespace-nowrap",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function accessTypeLabel(
  type: "PROFESSIONAL" | "ACCOUNT_BASED" | "OTP_GUEST"
): { label: string; tone: BadgeTone } {
  switch (type) {
    case "PROFESSIONAL":
      return { label: "Tanpa Login (WhatsApp)", tone: "neutral" };
    case "ACCOUNT_BASED":
      return { label: "Akun Astrify", tone: "blue" };
    case "OTP_GUEST":
      return { label: "Guest Checkout", tone: "dark" };
  }
}

export function orderStatusMeta(status: string): {
  label: string;
  tone: BadgeTone;
} {
  switch (status) {
    case "CONSULTATION_DRAFT":
      return { label: "Draf Konsultasi", tone: "warn" };
    case "PENDING_PAYMENT":
    case "PENDING":
      return { label: "Menunggu Pembayaran", tone: "warn" };
    case "UNDER_REVIEW":
      return { label: "Ditinjau", tone: "blue" };
    case "PAID":
      return { label: "Terbayar", tone: "ok" };
    case "NUMBER_ALLOCATED":
      return { label: "Nomor Dialokasikan", tone: "blue" };
    case "WAITING_OTP":
      return { label: "Menunggu OTP", tone: "warn" };
    case "OTP_RECEIVED":
      return { label: "OTP Diterima", tone: "ok" };
    case "IN_PROGRESS":
    case "PROCESSING":
    case "PROVISIONING":
      return { label: "Diproses", tone: "blue" };
    case "ACTIVE":
    case "APPROVED":
    case "CONNECTED":
    case "RUNNING":
    case "COMPLETED":
      return { label: status === "COMPLETED" ? "Selesai" : "Aktif", tone: "ok" };
    case "DISCONNECTED":
    case "STOPPED":
    case "CANCELLED":
    case "EXPIRED":
      return {
        label:
          status === "EXPIRED"
            ? "Kedaluwarsa"
            : status === "CANCELLED"
            ? "Dibatalkan"
            : "Terhenti",
        tone: "neutral",
      };
    case "FAILED":
    case "REJECTED":
    case "SUSPENDED":
      return {
        label:
          status === "REJECTED"
            ? "Ditolak"
            : status === "SUSPENDED"
            ? "Ditangguhkan"
            : "Gagal",
        tone: "err",
      };
    case "REFUNDED":
      return { label: "Refund", tone: "neutral" };
    default:
      return { label: status, tone: "neutral" };
  }
}
