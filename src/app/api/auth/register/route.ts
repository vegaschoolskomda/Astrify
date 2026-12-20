import { NextResponse } from "next/server";
import { z } from "zod";
import { createSessionCookie, toSessionUser } from "@/lib/auth";
import { hashPassword } from "@/lib/security";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter.").max(100),
  email: z.string().trim().toLowerCase().email("Format email tidak valid."),
  whatsapp: z
    .string()
    .trim()
    .max(25)
    .optional()
    .or(z.literal("")),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter.")
    .max(128, "Password terlalu panjang."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Data registrasi tidak valid.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const store = readStore();
    const exists = store.users.some((u) => u.email === parsed.data.email);
    if (exists) {
      return NextResponse.json(
        { error: "Email tersebut sudah terdaftar. Silakan masuk ke akunmu." },
        { status: 409 }
      );
    }

    const seedAdminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
    const isBootstrapAdmin =
      Boolean(seedAdminEmail) && parsed.data.email === seedAdminEmail;

    const newUser = {
      id: makeId("usr"),
      name: parsed.data.name,
      email: parsed.data.email,
      whatsapp: parsed.data.whatsapp ? parsed.data.whatsapp : null,
      passwordHash: hashPassword(parsed.data.password),
      role: (isBootstrapAdmin ? "ADMIN" : "CUSTOMER") as "ADMIN" | "CUSTOMER",
      isActive: true,
      routerBalanceIdr: 0,
      createdAt: new Date().toISOString(),
    };

    store.users.push(newUser);
    appendAuditLog(store, {
      actorId: newUser.id,
      actorEmail: newUser.email,
      action: "USER_REGISTERED",
      targetType: "User",
      targetId: newUser.id,
    });
    writeStore(store);

    await createSessionCookie(newUser.id);

    return NextResponse.json(
      { user: toSessionUser(newUser) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Tidak dapat memproses registrasi saat ini." },
      { status: 500 }
    );
  }
}
