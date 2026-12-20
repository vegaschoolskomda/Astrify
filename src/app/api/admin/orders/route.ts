import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { appendAuditLog, readStore, writeStore } from "@/lib/store";

const updateOrderSchema = z.object({
  orderCode: z.string().trim().min(1),
  status: z.enum([
    "CONSULTATION_DRAFT",
    "PENDING_PAYMENT",
    "PAID",
    "IN_PROGRESS",
    "ACTIVE",
    "COMPLETED",
    "CANCELLED",
    "EXPIRED",
    "FAILED",
    "REFUNDED",
  ]),
  confirmedByAdmin: z.boolean().optional(),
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
  const parsed = updateOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data status pesanan tidak valid." }, { status: 400 });
  }

  const store = readStore();
  const order = store.orders.find((o) => o.orderCode === parsed.data.orderCode);
  if (!order) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  order.status = parsed.data.status;
  if (parsed.data.confirmedByAdmin !== undefined) {
    order.confirmedByAdmin = parsed.data.confirmedByAdmin;
  }
  order.updatedAt = new Date().toISOString();

  appendAuditLog(store, {
    actorId: auth.user.id,
    actorEmail: auth.user.email,
    action: `ORDER_STATUS_${parsed.data.status}`,
    targetType: "Order",
    targetId: order.orderCode,
  });
  writeStore(store);

  return NextResponse.json({ order });
}
