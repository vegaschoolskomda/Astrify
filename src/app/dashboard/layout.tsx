import {
  CUSTOMER_NAV_GROUPS,
  DashboardShell,
} from "@/components/DashboardShell";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser("/dashboard");

  return (
    <DashboardShell
      user={user}
      groups={CUSTOMER_NAV_GROUPS}
      title="Dashboard Pelanggan"
      switchHref={user.role === "ADMIN" ? "/admin" : undefined}
      switchLabel={user.role === "ADMIN" ? "Buka Admin Panel" : undefined}
    >
      {children}
    </DashboardShell>
  );
}
