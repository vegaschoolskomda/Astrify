import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";

const botSchema = z.object({
  name: z.string().trim().min(2, "Nama instance minimal 2 karakter.").max(60),
  botType: z.enum(["PERSONAL", "GROUP", "STORE"]),
  phoneNumber: z.string().trim().max(25).optional().or(z.literal("")),
  webhookUrl: z.string().trim().url("Format URL webhook tidak valid.").optional().or(z.literal("")),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = botSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data instance bot tidak valid." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const instance = {
      id: makeId("bot"),
      userId: user.id,
      name: parsed.data.name,
      botType: parsed.data.botType,
      phoneNumber: parsed.data.phoneNumber || null,
      status: "PENDING" as const,
      webhookUrl: parsed.data.webhookUrl || null,
      createdAt: now,
      updatedAt: now,
    };

    const store = readStore();
    store.botInstances.unshift(instance);
    appendAuditLog(store, {
      actorId: user.id,
      actorEmail: user.email,
      action: "BOT_INSTANCE_REQUESTED",
      targetType: "BotInstance",
      targetId: instance.id,
    });
    writeStore(store);

    return NextResponse.json({ instance }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan pengajuan bot." }, { status: 500 });
  }
}
