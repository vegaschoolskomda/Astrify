import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { appendAuditLog, readStore, writeStore } from "@/lib/store";

const updateUserSchema = z.object({
  userId: z.string().trim().min(1),
  isActive: z.boolean().optional(),
  role: z.enum(["CUSTOMER", "ADMIN"]).optional(),
});

async function requireAdminApi() {
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 }) };
  if (user.role !== "ADMIN") return { error: NextResponse.json({ error: "Khusus administrator." }, { status: 403 }) };
  return { user };
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data pengguna tidak valid." }, { status: 400 });
  }

  if (parsed.data.userId === auth.user.id && parsed.data.isActive === false) {
    return NextResponse.json(
      { error: "Tidak dapat menonaktifkan akun admin yang sedang digunakan." },
      { status: 400 }
    );
  }

  const store = readStore();
  const target = store.users.find((u) => u.id === parsed.data.userId);
  if (!target) {
    return NextResponse.json({ error: "Pengguna tidak ditemukan." }, { status: 404 });
  }

  if (parsed.data.isActive !== undefined) target.isActive = parsed.data.isActive;
  if (parsed.data.role !== undefined) target.role = parsed.data.role;

  appendAuditLog(store, {
    actorId: auth.user.id,
    actorEmail: auth.user.email,
    action: "CUSTOMER_UPDATED",
    targetType: "User",
    targetId: target.id,
  });
  writeStore(store);

  return NextResponse.json({ ok: true });
}
