import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { paymentProviderAdapter } from "@/lib/providers";

const topupSchema = z.object({
  amountIdr: z.number().int().min(1000, "Minimal top up saldo adalah Rp1.000.").max(50000000),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  const body = await request.json();
  const parsed = topupSchema.safeParse({
    amountIdr: Number(body?.amountIdr),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Nominal top up tidak valid." },
      { status: 400 }
    );
  }

  const charge = await paymentProviderAdapter.createCharge();
  return NextResponse.json(
    {
      configured: charge.configured,
      status: charge.status,
      amountIdr: parsed.data.amountIdr,
      message: charge.message,
    },
    { status: charge.configured ? 501 : 503 }
  );
}
