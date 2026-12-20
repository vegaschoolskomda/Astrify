import { NextResponse } from "next/server";
import { safeEqualHex, sha256Hex } from "@/lib/security";
import { readStore } from "@/lib/store";

export async function GET(
  request: Request,
  context: { params: Promise<{ orderCode: string }> }
) {
  const { orderCode } = await context.params;
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token")?.trim() ?? "";

  if (!token) {
    return NextResponse.json(
      {
        error:
          "Token pelacakan wajib disertakan. Pesanan OTP tidak dapat dibuka hanya dengan kode pesanan.",
      },
      { status: 401 }
    );
  }

  const store = readStore();
  const order = store.otpOrders.find((o) => o.orderCode === orderCode);
  if (!order) {
    return NextResponse.json(
      { error: "Pesanan OTP tidak ditemukan atau token tidak valid." },
      { status: 404 }
    );
  }

  const providedHash = sha256Hex(token);
  if (!safeEqualHex(providedHash, order.trackingTokenHash)) {
    return NextResponse.json(
      { error: "Token pelacakan tidak valid." },
      { status: 403 }
    );
  }

  const { trackingTokenHash: _hash, ...safeOrder } = order;
  void _hash;
  return NextResponse.json({ order: safeOrder });
}
