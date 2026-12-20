import { NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword, sha256Hex } from "@/lib/security";
import { appendAuditLog, readStore, writeStore } from "@/lib/store";

const resetSchema = z.object({
  token: z.string().trim().min(16, "Token reset tidak valid."),
  password: z.string().min(8, "Password baru minimal 8 karakter.").max(128),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = resetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data tidak valid." },
        { status: 400 }
      );
    }

    const tokenHash = sha256Hex(parsed.data.token);
    const store = readStore();
    const record = store.passwordResets.find((r) => r.tokenHash === tokenHash);

    if (!record || record.usedAt || new Date(record.expiresAt).getTime() <= Date.now()) {
      return NextResponse.json(
        { error: "Token reset tidak valid atau sudah kedaluwarsa." },
        { status: 400 }
      );
    }

    const user = store.users.find((u) => u.id === record.userId);
    if (!user) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
    }

    user.passwordHash = hashPassword(parsed.data.password);
    record.usedAt = new Date().toISOString();
    // Invalidate existing sessions for security
    store.sessions = store.sessions.filter((s) => s.userId !== user.id);

    appendAuditLog(store, {
      actorId: user.id,
      actorEmail: user.email,
      action: "PASSWORD_RESET_COMPLETED",
      targetType: "User",
      targetId: user.id,
    });
    writeStore(store);

    return NextResponse.json({
      ok: true,
      message: "Password berhasil diperbarui. Silakan login kembali.",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui password." },
      { status: 500 }
    );
  }
}
