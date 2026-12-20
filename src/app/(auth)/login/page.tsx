import { Suspense } from "react";
import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke satu akun Astrify untuk mengelola seluruh layanan berbasis akun.",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="surface-card p-8 text-sm text-[#667085]">
          Memuat formulir masuk...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
