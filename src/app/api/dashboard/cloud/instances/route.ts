import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";

const cloudSchema = z.object({
  name: z.string().trim().min(2, "Nama server minimal 2 karakter.").max(60),
  serviceKind: z.enum([
    "Web Hosting",
    "VPS",
    "Application Hosting",
    "Database Hosting",
    "Cloud Server",
  ]),
  region: z.string().trim().min(2).max(40).default("id-jakarta"),
  packageName: z.string().trim().min(2).max(80),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = cloudSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data instance cloud tidak valid." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const instance = {
      id: makeId("cld"),
      userId: user.id,
      name: parsed.data.name,
      serviceKind: parsed.data.serviceKind,
      region: parsed.data.region,
      packageName: parsed.data.packageName,
      status: "PENDING" as const,
      createdAt: now,
      updatedAt: now,
    };

    const store = readStore();
    store.cloudInstances.unshift(instance);
    appendAuditLog(store, {
      actorId: user.id,
      actorEmail: user.email,
      action: "CLOUD_INSTANCE_REQUESTED",
      targetType: "CloudInstance",
      targetId: instance.id,
    });
    writeStore(store);

    return NextResponse.json({ instance }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan permintaan cloud instance." },
      { status: 500 }
    );
  }
}
