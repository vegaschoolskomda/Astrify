import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { generateAstrifyApiKey } from "@/lib/security";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";

const createKeySchema = z.object({
  name: z.string().trim().min(2, "Nama API key minimal 2 karakter.").max(60),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  const store = readStore();
  const keys = store.apiKeys
    .filter((k) => k.userId === user.id)
    .map(({ keyHash: _hash, ...safe }) => {
      void _hash;
      return safe;
    });

  return NextResponse.json({ keys });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createKeySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Nama key tidak valid." },
        { status: 400 }
      );
    }

    const { plainKey, keyPrefix, keyHash } = generateAstrifyApiKey();
    const now = new Date().toISOString();
    const record = {
      id: makeId("key"),
      userId: user.id,
      name: parsed.data.name,
      keyPrefix,
      keyHash,
      isActive: true,
      lastUsedAt: null,
      revokedAt: null,
      createdAt: now,
    };

    const store = readStore();
    store.apiKeys.unshift(record);
    appendAuditLog(store, {
      actorId: user.id,
      actorEmail: user.email,
      action: "API_KEY_CREATED",
      targetType: "ApiKey",
      targetId: record.id,
    });
    writeStore(store);

    return NextResponse.json(
      {
        key: {
          id: record.id,
          name: record.name,
          keyPrefix: record.keyPrefix,
          isActive: record.isActive,
          createdAt: record.createdAt,
        },
        plainKey,
        warning:
          "Salin API key ini sekarang. Untuk alasan keamanan, key penuh tidak akan ditampilkan lagi.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal membuat API key." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID key wajib disertakan." }, { status: 400 });
  }

  const store = readStore();
  const target = store.apiKeys.find((k) => k.id === id && k.userId === user.id);
  if (!target) {
    return NextResponse.json({ error: "API key tidak ditemukan." }, { status: 404 });
  }

  target.isActive = false;
  target.revokedAt = new Date().toISOString();
  appendAuditLog(store, {
    actorId: user.id,
    actorEmail: user.email,
    action: "API_KEY_REVOKED",
    targetType: "ApiKey",
    targetId: target.id,
  });
  writeStore(store);

  return NextResponse.json({ ok: true });
}
