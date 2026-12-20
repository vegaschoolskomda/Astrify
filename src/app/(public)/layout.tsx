import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";
import { getCurrentUser } from "@/lib/auth";
import { getPublicSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, settings] = await Promise.all([
    getCurrentUser(),
    Promise.resolve(getPublicSettings()),
  ]);

  return (
    <>
      <PublicNavbar
        user={user}
        announcement={
          settings.announcementEnabled && settings.announcementBanner
            ? settings.announcementBanner
            : undefined
        }
      />
      <main className="flex-1">{children}</main>
      <PublicFooter settings={settings} />
    </>
  );
}
