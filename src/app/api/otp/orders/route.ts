import { NextResponse } from "next/server";
import { z } from "zod";
import { otpProviderAdapter, paymentProviderAdapter } from "@/lib/providers";
import {
  generateOrderCode,
  generateSecureToken,
  sha256Hex,
} from "@/lib/security";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";

const otpOrderSchema = z.object({
  customerName: z.string().trim().min(2, "Nama pemesan minimal 2 karakter.").max(80),
  optionId: z.string().trim().min(1, "Pilih layanan OTP terlebih dahulu."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = otpOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data pesanan OTP tidak valid." },
        { status: 400 }
      );
    }

    const store = readStore();
    const option = store.otpOptions.find((o) => o.id === parsed.data.optionId);
    if (!option) {
      return NextResponse.json(
        { error: "Opsi layanan OTP tidak ditemukan." },
        { status: 404 }
      );
    }

    const orderCode = generateOrderCode("OTP");
    const trackingToken = generateSecureToken(24);
    const trackingTokenHash = sha256Hex(trackingToken);
    const now = new Date().toISOString();

    const otpReady = otpProviderAdapter.isConfigured();
    const paymentReady = paymentProviderAdapter.isConfigured();

    // Refuse to fabricate fake numbers or fake paid statuses!
    const order = {
      id: makeId("otpo"),
      orderCode,
      trackingTokenHash,
      customerName: parsed.data.customerName,
      platformName: option.platform,
      countryCode: option.countryCode,
      countryName: option.countryName,
      virtualNumber: null,
      otpCode: null,
      amountIdr: option.priceIdr ?? 0,
      status: "PENDING_PAYMENT" as const,
      failureReason:
        !otpReady || !paymentReady
          ? "Integrasi provider OTP atau payment gateway belum dikonfigurasi pada server. Tidak ada nomor dialokasikan atau dana ditagih."
          : null,
      refundPolicyNote:
        "Apabila pembayaran telah terverifikasi tetapi nomor gagal dialokasikan atau kode OTP tidak masuk hingga batas waktu berakhir, pesanan berubah menjadi Failed/Expired dan dapat diajukan refund sesuai ketentuan.",
      expiresAt: new Date(Date.now() + 1000 * 60 * 15).toISOString(),
      createdAt: now,
      updatedAt: now,
    };

    store.otpOrders.unshift(order);
    appendAuditLog(store, {
      actorId: null,
      actorEmail: "guest:otp",
      action: "OTP_ORDER_CREATED",
      targetType: "OtpOrder",
      targetId: orderCode,
    });
    writeStore(store);

    return NextResponse.json(
      {
        orderCode,
        trackingToken,
        trackingUrl: `/otp/order/${orderCode}?token=${encodeURIComponent(trackingToken)}`,
        status: order.status,
        providerConfigured: otpReady,
        paymentConfigured: paymentReady,
        notice:
          !otpReady || !paymentReady
            ? "Pesanan dibuat sebagai draf pelacakan. Provider OTP atau payment gateway belum dikonfigurasi sehingga tidak ada pembayaran atau nomor virtual yang diterbitkan."
            : "Simpan tautan pelacakan ini untuk memantau status pesanan OTP.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal membuat pesanan OTP." },
      { status: 500 }
    );
  }
}
