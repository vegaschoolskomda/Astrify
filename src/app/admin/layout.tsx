import {
  ADMIN_NAV_GROUPS,
  DashboardShell,
} from "@/components/DashboardShell";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <DashboardShell
      user={user}
      groups={ADMIN_NAV_GROUPS}
      title="Admin Dashboard"
      switchHref="/dashboard"
      switchLabel="Ke Dashboard Pelanggan"
    >
      {children}
    </DashboardShell>
  );
}
