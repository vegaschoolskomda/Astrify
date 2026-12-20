import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, toSessionUser } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/security";
import { readStore, writeStore } from "@/lib/store";

const profileSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter.").max(100),
  whatsapp: z.string().trim().max(25).optional().or(z.literal("")),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
});

export async function PATCH(request: Request) {
  const sessionUser = await getCurrentUser();
  if (!sessionUser) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data tidak valid." },
        { status: 400 }
      );
    }

    const store = readStore();
    const user = store.users.find((u) => u.id === sessionUser.id);
    if (!user) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
    }

    user.name = parsed.data.name;
    user.whatsapp = parsed.data.whatsapp ? parsed.data.whatsapp : null;

    if (parsed.data.newPassword && parsed.data.newPassword.length > 0) {
      if (parsed.data.newPassword.length < 8) {
        return NextResponse.json(
          { error: "Password baru minimal 8 karakter." },
          { status: 400 }
        );
      }
      if (
        !parsed.data.currentPassword ||
        !verifyPassword(parsed.data.currentPassword, user.passwordHash)
      ) {
        return NextResponse.json(
          { error: "Password saat ini tidak sesuai." },
          { status: 400 }
        );
      }
      user.passwordHash = hashPassword(parsed.data.newPassword);
    }

    writeStore(store);
    return NextResponse.json({ user: toSessionUser(user) });
  } catch {
    return NextResponse.json(
      { error: "Tidak dapat memperbarui profil." },
      { status: 500 }
    );
  }
}
