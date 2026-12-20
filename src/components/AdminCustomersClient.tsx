"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDateTime } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";
import { useToast } from "./ToastProvider";
import type { SessionUser } from "@/lib/types";

export function AdminCustomersClient({
  initialUsers,
  currentAdminId,
}: {
  initialUsers: SessionUser[];
  currentAdminId: string;
}) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [users, setUsers] = useState(initialUsers);

  async function toggleActive(u: SessionUser) {
    try {
      const res = await fetch("/api/admin/customers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: u.id, isActive: !u.isActive }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal memperbarui akun.");
        return;
      }
      setUsers((prev) =>
        prev.map((item) =>
          item.id === u.id ? { ...item, isActive: !item.isActive } : item
        )
      );
      pushToast("success", `Status akun ${u.email} diperbarui.`);
      router.refresh();
    } catch {
      pushToast("error", "Gangguan koneksi.");
    }
  }

  return (
    <div className="surface-card overflow-x-auto">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-medium text-[#667085]">
          <tr>
            <th className="px-4 py-3">Nama</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Terdaftar</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E7EB]">
          {users.map((u) => (
            <tr key={u.id}>
              <td className="px-4 py-3 font-medium text-[#101828]">{u.name}</td>
              <td className="px-4 py-3 text-[#475467]">{u.email}</td>
              <td className="px-4 py-3">
                <StatusBadge tone={u.role === "ADMIN" ? "dark" : "blue"}>
                  {u.role}
                </StatusBadge>
              </td>
              <td className="px-4 py-3">
                <StatusBadge tone={u.isActive ? "ok" : "err"}>
                  {u.isActive ? "Aktif" : "Nonaktif"}
                </StatusBadge>
              </td>
              <td className="px-4 py-3 text-xs text-[#667085] tabular-nums">
                {formatDateTime(u.createdAt)}
              </td>
              <td className="px-4 py-3 text-right">
                {u.id !== currentAdminId ? (
                  <button
                    type="button"
                    onClick={() => toggleActive(u)}
                    className="btn-secondary min-h-[34px] px-3 text-xs"
                  >
                    {u.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                ) : (
                  <span className="text-xs text-[#667085]">Akun Anda</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
