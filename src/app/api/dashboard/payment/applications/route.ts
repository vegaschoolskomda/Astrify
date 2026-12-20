import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";

const paymentAppSchema = z.object({
  businessName: z.string().trim().min(2, "Nama bisnis minimal 2 karakter.").max(100),
  businessType: z.string().trim().min(2, "Jenis usaha wajib diisi.").max(80),
  websiteUrl: z.string().trim().url("Format URL tidak valid.").optional().or(z.literal("")),
  contactPhone: z.string().trim().min(9, "Nomor kontak minimal 9 digit.").max(25),
  description: z.string().trim().min(10, "Deskripsi minimal 10 karakter.").max(1000),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = paymentAppSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data pengajuan tidak valid." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const application = {
      id: makeId("pay"),
      userId: user.id,
      businessName: parsed.data.businessName,
      businessType: parsed.data.businessType,
      websiteUrl: parsed.data.websiteUrl || null,
      contactPhone: parsed.data.contactPhone,
      description: parsed.data.description,
      status: "PENDING" as const,
      reviewerNote: null,
      createdAt: now,
      updatedAt: now,
    };

    const store = readStore();
    store.paymentApplications.unshift(application);
    appendAuditLog(store, {
      actorId: user.id,
      actorEmail: user.email,
      action: "PAYMENT_APPLICATION_SUBMITTED",
      targetType: "PaymentApplication",
      targetId: application.id,
    });
    writeStore(store);

    return NextResponse.json({ application }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengirim pengajuan integrasi." },
      { status: 500 }
    );
  }
}
