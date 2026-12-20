import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { appendAuditLog, readStore, writeStore } from "@/lib/store";

const updateServiceSchema = z.object({
  slug: z.string().trim().min(1),
  name: z.string().trim().min(2).max(100).optional(),
  shortDesc: z.string().trim().min(5).max(300).optional(),
  description: z.string().trim().min(10).max(2000).optional(),
  waTemplate: z.string().max(2000).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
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
  const parsed = updateServiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data layanan tidak valid." },
      { status: 400 }
    );
  }

  const store = readStore();
  const service = store.services.find((s) => s.slug === parsed.data.slug);
  if (!service) {
    return NextResponse.json({ error: "Layanan tidak ditemukan." }, { status: 404 });
  }

  if (parsed.data.name !== undefined) service.name = parsed.data.name;
  if (parsed.data.shortDesc !== undefined) service.shortDesc = parsed.data.shortDesc;
  if (parsed.data.description !== undefined) service.description = parsed.data.description;
  if (parsed.data.waTemplate !== undefined) service.waTemplate = parsed.data.waTemplate;
  if (parsed.data.isActive !== undefined) service.isActive = parsed.data.isActive;
  if (parsed.data.isFeatured !== undefined) service.isFeatured = parsed.data.isFeatured;

  appendAuditLog(store, {
    actorId: auth.user.id,
    actorEmail: auth.user.email,
    action: "SERVICE_UPDATED",
    targetType: "Service",
    targetId: service.slug,
  });
  writeStore(store);

  return NextResponse.json({ service });
}
