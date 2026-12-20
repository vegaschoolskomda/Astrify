import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";
import { StatusBadge, orderStatusMeta } from "@/components/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { safeEqualHex, sha256Hex } from "@/lib/security";
import { getPublicSettings, readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function OtpOrderTrackingPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderCode: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { orderCode } = await params;
  const { token } = await searchParams;
  const user = await getCurrentUser();
  const settings = getPublicSettings();
  const store = readStore();

  const order = store.otpOrders.find((o) => o.orderCode === orderCode) ?? null;
  const providedToken = token?.trim() ?? "";
  const authorized =
    Boolean(order && providedToken) &&
    safeEqualHex(sha256Hex(providedToken), order!.trackingTokenHash);

  return (
    <>
      <PublicNavbar user={user} />
      <main className="flex-1">
        <div className="container-page max-w-3xl py-12 md:py-16 space-y-6">
          <Link
            href="/otp"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#475467] hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Astrify OTP
          </Link>

          {!authorized || !order ? (
            <div className="surface-card p-6 md:p-8 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B42318]" aria-hidden="true" />
                <div className="space-y-1">
                  <h1 className="text-xl font-semibold text-[#101828]">
                    Akses Pelacakan Ditolak
                  </h1>
                  <p className="text-sm leading-relaxed text-[#475467]">
                    Halaman tracking OTP wajib menyertakan token pelacakan rahasia yang
                    sah pada URL (`?token=...`). Pesanan tidak dapat dibuka hanya
                    dengan mengetahui kode pesanan {orderCode}.
                  </p>
                </div>
              </div>
              <Link href="/otp" className="btn-secondary">
                Buat Pesanan Baru
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="surface-card p-6 md:p-8 space-y-6">
                <div className="flex flex-col gap-3 border-b border-[#E5E7EB] pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#667085]">Kode Pesanan</p>
                    <h1 className="text-2xl font-semibold text-[#101828] tabular-nums">
                      {order.orderCode}
                    </h1>
                  </div>
                  <StatusBadge tone={orderStatusMeta(order.status).tone}>
                    {orderStatusMeta(order.status).label}
                  </StatusBadge>
                </div>

                <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#667085]">Nama Pemesan</dt>
                    <dd className="font-medium text-[#101828]">{order.customerName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Layanan & Negara</dt>
                    <dd className="font-medium text-[#101828]">
                      {order.platformName} ({order.countryName})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Nominal</dt>
                    <dd className="font-medium text-[#101828] tabular-nums">
                      {order.amountIdr > 0
                        ? formatRupiah(order.amountIdr)
                        : "Menunggu harga provider"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Dibuat</dt>
                    <dd className="font-medium text-[#101828] tabular-nums">
                      {formatDateTime(order.createdAt)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Nomor Virtual</dt>
                    <dd className="font-medium text-[#101828] tabular-nums">
                      {order.virtualNumber ?? "Belum dialokasikan"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Kode OTP</dt>
                    <dd className="font-medium text-[#101828] tabular-nums">
                      {order.otpCode ?? "Belum diterima"}
                    </dd>
                  </div>
                  {order.expiresAt && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#667085]">Batas Waktu Sesi</dt>
                      <dd className="font-medium text-[#101828] tabular-nums">
                        {formatDateTime(order.expiresAt)}
                      </dd>
                    </div>
                  )}
                </dl>

                {order.failureReason && (
                  <div className="rounded-[8px] border border-[#FEDF89] bg-[#FFFAEB] p-4 text-sm text-[#7A2E0E]">
                    {order.failureReason}
                  </div>
                )}

                <div className="border-t border-[#E5E7EB] pt-4 text-xs leading-relaxed text-[#475467]">
                  <strong className="text-[#101828]">Kebijakan Refund: </strong>
                  {order.refundPolicyNote}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <PublicFooter settings={settings} />
    </>
  );
}
