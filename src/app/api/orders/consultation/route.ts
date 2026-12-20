import { NextResponse } from "next/server";
import { z } from "zod";
import { generateOrderCode } from "@/lib/security";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";
import {
  buildWhatsAppClickToChatUrl,
  buildWhatsAppMessageFromEntries,
} from "@/lib/whatsapp";

const payloadSchema = z.object({
  serviceSlug: z.string().trim().min(1),
  packageSlug: z.string().trim().optional(),
  values: z.record(z.string().max(2000)),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = payloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Data formulir tidak valid." },
        { status: 400 }
      );
    }

    const store = readStore();
    const service = store.services.find(
      (s) => s.slug === parsed.data.serviceSlug && s.isActive
    );

    if (!service || service.orderMethod !== "WHATSAPP_FORM") {
      return NextResponse.json(
        { error: "Layanan tidak ditemukan atau tidak menggunakan formulir WhatsApp." },
        { status: 404 }
      );
    }

    const fields = service.formFields ?? [];
    const fieldErrors: Record<string, string> = {};
    const entries: Array<{ fieldName: string; fieldLabel: string; value: string }> = [];

    for (const field of fields) {
      const value = (parsed.data.values[field.name] ?? "").trim();
      if (field.required && !value) {
        fieldErrors[field.name] = `${field.label} wajib diisi.`;
        continue;
      }
      if (field.type === "tel" && value) {
        const digits = value.replace(/\D/g, "");
        if (digits.length < 9 || digits.length > 15) {
          fieldErrors[field.name] = "Masukkan nomor WhatsApp yang valid (9-15 digit).";
          continue;
        }
      }
      if (value) {
        entries.push({
          fieldName: field.name,
          fieldLabel: field.label,
          value,
        });
      }
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: "Mohon lengkapi kolom wajib yang ditandai.", fieldErrors },
        { status: 400 }
      );
    }

    const selectedPkg = parsed.data.packageSlug
      ? service.packages.find((p) => p.slug === parsed.data.packageSlug) ?? null
      : null;

    if (selectedPkg) {
      entries.unshift({
        fieldName: "packageName",
        fieldLabel: "Pilihan jalur / paket",
        value: selectedPkg.name,
      });
    }

    const orderCode = generateOrderCode("AST");
    const waMessage = buildWhatsAppMessageFromEntries({
      serviceName: service.name,
      template: service.waTemplate,
      entries: entries.map((e) => ({ label: e.fieldLabel, value: e.value })),
      orderCode,
    });
    const whatsappUrl = buildWhatsAppClickToChatUrl(
      store.settings.whatsappNumber,
      waMessage
    );

    const customerName =
      (parsed.data.values.fullName ?? parsed.data.values.name ?? "Tamu").trim();
    const customerPhone = (parsed.data.values.whatsapp ?? "").trim() || null;

    const now = new Date().toISOString();
    store.orders.unshift({
      id: makeId("ord"),
      orderCode,
      userId: null,
      serviceSlug: service.slug,
      serviceName: service.name,
      packageSlug: selectedPkg?.slug ?? null,
      packageName: selectedPkg?.name ?? null,
      customerName,
      customerPhone,
      amountIdr: selectedPkg?.priceIdr ?? 0,
      status: "CONSULTATION_DRAFT",
      responses: entries,
      waMessage,
      whatsappUrl,
      confirmedByAdmin: false,
      createdAt: now,
      updatedAt: now,
    });

    appendAuditLog(store, {
      actorId: null,
      actorEmail: null,
      action: "CONSULTATION_DRAFT_CREATED",
      targetType: "Order",
      targetId: orderCode,
    });
    writeStore(store);

    return NextResponse.json(
      {
        orderCode,
        status: "CONSULTATION_DRAFT",
        destinationNumber: store.settings.whatsappNumber,
        waMessage,
        whatsappUrl,
        notice:
          "Pesan belum terkirim dan pesanan belum terkonfirmasi sampai kamu menekan tombol Send di WhatsApp dan mendapatkan konfirmasi dari tim Astrify.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Terjadi kendala saat membuat pesan WhatsApp." },
      { status: 500 }
    );
  }
}
