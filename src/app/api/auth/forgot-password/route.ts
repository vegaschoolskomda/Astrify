import { NextResponse } from "next/server";
import { z } from "zod";
import { generateSecureToken, sha256Hex } from "@/lib/security";
import { makeId, readStore, writeStore } from "@/lib/store";

const forgotSchema = z.object({
  email: z.string().trim().toLowerCase().email("Format email tidak valid."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = forgotSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Email tidak valid." },
        { status: 400 }
      );
    }

    const store = readStore();
    const user = store.users.find((u) => u.email === parsed.data.email);

    if (user && user.isActive) {
      const token = generateSecureToken(24);
      store.passwordResets.push({
        id: makeId("rst"),
        userId: user.id,
        tokenHash: sha256Hex(token),
        expiresAt: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
        usedAt: null,
        createdAt: new Date().toISOString(),
      });
      writeStore(store);

      // SMTP email provider is not configured in this environment.
      // Never expose reset token in production response.
      const emailConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);
      return NextResponse.json({
        ok: true,
        emailConfigured,
        message: emailConfigured
          ? "Jika email terdaftar, tautan reset password telah dikirim."
          : "Permintaan reset dicatat, tetapi layanan email (SMTP) belum dikonfigurasi pada server.",
      });
    }

    return NextResponse.json({
      ok: true,
      emailConfigured: Boolean(process.env.SMTP_HOST && process.env.SMTP_USER),
      message:
        "Jika email terdaftar, instruksi reset password akan diproses saat layanan email aktif.",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses permintaan reset password." },
      { status: 500 }
    );
  }
}
