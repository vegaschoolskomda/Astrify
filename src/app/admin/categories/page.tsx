import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { StatusBadge, accessTypeLabel } from "@/components/StatusBadge";

export default async function AdminCategoriesPage() {
  await requireAdmin();
  const categories = readStore().categories;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">Kategori Layanan</h1>
        <p className="text-sm text-[#475467]">
          Daftar kategori yang mengelompokkan layanan publik, akun, dan guest OTP.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {categories.map((cat) => {
          const badge = accessTypeLabel(cat.accessGroup);
          return (
            <div key={cat.slug} className="surface-card p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#101828]">{cat.name}</h2>
                <StatusBadge tone={badge.tone}>{badge.label}</StatusBadge>
              </div>
              <p className="text-sm text-[#475467]">{cat.description}</p>
              <p className="text-xs font-mono text-[#667085]">slug: {cat.slug}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
