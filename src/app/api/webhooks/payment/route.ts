import { NextResponse } from "next/server";
import { verifyHmacSignature } from "@/lib/security";
import { appendAuditLog, readStore, writeStore } from "@/lib/store";

export async function POST(request: Request) {
  const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json(
      {
        error:
          "PAYMENT_WEBHOOK_SECRET belum dikonfigurasi. Webhook ditolak untuk mencegah pembaruan status tanpa verifikasi.",
      },
      { status: 503 }
    );
  }

  const signature = request.headers.get("x-astrify-signature") ?? "";
  const rawBody = await request.text();

  if (!verifyHmacSignature(rawBody, signature, webhookSecret)) {
    return NextResponse.json(
      { error: "Tanda tangan webhook tidak valid." },
      { status: 401 }
    );
  }

  try {
    const payload = JSON.parse(rawBody) as {
      referenceCode?: string;
      status?: "PAID" | "FAILED" | "EXPIRED" | "REFUNDED";
    };

    if (!payload.referenceCode || !payload.status) {
      return NextResponse.json(
        { error: "Payload webhook tidak lengkap." },
        { status: 400 }
      );
    }

    const store = readStore();
    const tx = store.transactions.find(
      (t) => t.referenceCode === payload.referenceCode
    );
    if (!tx) {
      return NextResponse.json(
        { error: "Transaksi tidak ditemukan." },
        { status: 404 }
      );
    }

    // Idempotency: ignore duplicate PAID webhooks
    if (tx.status === payload.status && tx.verifiedByServer) {
      return NextResponse.json({ ok: true, idempotent: true });
    }

    tx.status = payload.status;
    tx.verifiedByServer = true;

    appendAuditLog(store, {
      actorId: null,
      actorEmail: "webhook:payment",
      action: `PAYMENT_WEBHOOK_${payload.status}`,
      targetType: "Transaction",
      targetId: tx.referenceCode,
    });
    writeStore(store);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Payload webhook tidak dapat diproses." },
      { status: 400 }
    );
  }
}
