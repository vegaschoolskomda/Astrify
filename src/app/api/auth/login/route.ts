import { NextResponse } from "next/server";
import { z } from "zod";
import { createSessionCookie, toSessionUser } from "@/lib/auth";
import { verifyPassword } from "@/lib/security";
import { readStore } from "@/lib/store";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Format email tidak valid."),
  password: z.string().min(1, "Password wajib diisi."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data login tidak valid." },
        { status: 400 }
      );
    }

    const store = readStore();
    const user = store.users.find((u) => u.email === parsed.data.email);
    if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Email atau password tidak sesuai." },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: "Akun ini sedang dinonaktifkan oleh administrator." },
        { status: 403 }
      );
    }

    await createSessionCookie(user.id);

    return NextResponse.json({ user: toSessionUser(user) });
  } catch {
    return NextResponse.json(
      { error: "Tidak dapat memproses login saat ini." },
      { status: 500 }
    );
  }
}
