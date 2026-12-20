import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { appendAuditLog, makeId, readStore, writeStore } from "@/lib/store";

const faqCreateSchema = z.object({
  category: z.string().trim().min(2).max(50).default("Umum"),
  question: z.string().trim().min(5).max(240),
  answer: z.string().trim().min(5).max(1200),
  isActive: z.boolean().default(true),
});

const faqUpdateSchema = z.object({
  id: z.string().trim().min(1),
  category: z.string().trim().min(2).max(50).optional(),
  question: z.string().trim().min(5).max(240).optional(),
  answer: z.string().trim().min(5).max(1200).optional(),
  isActive: z.boolean().optional(),
});

async function requireAdminApi() {
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 }) };
  if (user.role !== "ADMIN") return { error: NextResponse.json({ error: "Khusus administrator." }, { status: 403 }) };
  return { user };
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = faqCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data FAQ tidak valid." },
      { status: 400 }
    );
  }

  const store = readStore();
  const faq = {
    id: makeId("faq"),
    ...parsed.data,
    sortOrder: store.faqs.length + 1,
  };
  store.faqs.push(faq);
  appendAuditLog(store, {
    actorId: auth.user.id,
    actorEmail: auth.user.email,
    action: "FAQ_CREATED",
    targetType: "Faq",
    targetId: faq.id,
  });
  writeStore(store);

  return NextResponse.json({ faq }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = faqUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data FAQ tidak valid." }, { status: 400 });
  }

  const store = readStore();
  const target = store.faqs.find((f) => f.id === parsed.data.id);
  if (!target) {
    return NextResponse.json({ error: "FAQ tidak ditemukan." }, { status: 404 });
  }

  if (parsed.data.category !== undefined) target.category = parsed.data.category;
  if (parsed.data.question !== undefined) target.question = parsed.data.question;
  if (parsed.data.answer !== undefined) target.answer = parsed.data.answer;
  if (parsed.data.isActive !== undefined) target.isActive = parsed.data.isActive;

  appendAuditLog(store, {
    actorId: auth.user.id,
    actorEmail: auth.user.email,
    action: "FAQ_UPDATED",
    targetType: "Faq",
    targetId: target.id,
  });
  writeStore(store);

  return NextResponse.json({ faq: target });
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if ("error" in auth) return auth.error;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID FAQ wajib disertakan." }, { status: 400 });
  }

  const store = readStore();
  store.faqs = store.faqs.filter((f) => f.id !== id);
  appendAuditLog(store, {
    actorId: auth.user.id,
    actorEmail: auth.user.email,
    action: "FAQ_DELETED",
    targetType: "Faq",
    targetId: id,
  });
  writeStore(store);

  return NextResponse.json({ ok: true });
}
