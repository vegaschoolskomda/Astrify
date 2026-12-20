import { requireUser } from "@/lib/auth";
import { readStore } from "@/lib/store";
import { RouterApiKeysClient } from "@/components/RouterApiKeysClient";

export default async function RouterApiKeysPage() {
  const user = await requireUser("/dashboard/router/api-keys");
  const keys = readStore()
    .apiKeys.filter((k) => k.userId === user.id)
    .map(({ keyHash: _hash, ...safe }) => {
      void _hash;
      return safe;
    });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-[#101828]">API Keys</h1>
        <p className="text-sm text-[#475467]">
          Buat dan cabut API key untuk mengautentikasi aplikasimu ke Astrify Router.
        </p>
      </div>
      <RouterApiKeysClient initialKeys={keys} />
    </div>
  );
}
