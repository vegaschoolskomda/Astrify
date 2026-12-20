import type { Metadata } from "next";
import RegisterForm from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Buat Akun",
  description: "Daftar satu akun Astrify untuk mengelola layanan berbasis akun.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
