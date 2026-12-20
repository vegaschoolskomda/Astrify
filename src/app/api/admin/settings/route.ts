import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { normalizeWhatsappNumber } from "@/lib/format";
import { appendAuditLog, readStore, writeStore } from "@/lib/store";

const settingsSchema = z.object({
  brandName: z.string().trim().min(1).max(60).optional(),
  slogan: z.string().trim().min(1).max(120).optional(),
  brandStatement: z.string().trim().min(1).max(200).optional(),
  whatsappNumber: z.string().trim().min(9).max(25).optional(),
  contactEmail: z.string().trim().email().optional(),
  location: z.string().trim().min(2).max(100).optional(),
  heroTitle: z.string().trim().min(5).max(160).optional(),
  heroSubtitle: z.string().trim().min(10).max(400).optional(),
  announcementBanner: z.string().trim().max(240).optional(),
  announcementEnabled: z.boolean().optional(),
});

async function requireAdminApi() {
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 }) };
  if (user.role !== "ADMIN") return { error: NextResponse.json({ error: "Khusus administrator." }, { status: 403 }) };
  return { user };
}

export async function GET() {
  const auth = await requireAdminApi();
  if ("error" in auth) return auth.error;
  return NextResponse.json({ settings: readStore().settings });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Pengaturan tidak valid." },
      { status: 400 }
    );
  }

  const store = readStore();
  store.settings = {
    ...store.settings,
    ...parsed.data,
    whatsappNumber: parsed.data.whatsappNumber
      ? normalizeWhatsappNumber(parsed.data.whatsappNumber)
      : store.settings.whatsappNumber,
  };

  appendAuditLog(store, {
    actorId: auth.user.id,
    actorEmail: auth.user.email,
    action: "SITE_SETTINGS_UPDATED",
    targetType: "SiteSetting",
    targetId: "global",
  });
  writeStore(store);

  return NextResponse.json({ settings: store.settings });
}
