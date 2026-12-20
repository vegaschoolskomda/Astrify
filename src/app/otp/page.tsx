import type { Metadata } from "next";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";
import { OtpOrderClient } from "@/components/OtpOrderClient";
import { getCurrentUser } from "@/lib/auth";
import { otpProviderAdapter, paymentProviderAdapter } from "@/lib/providers";
import { getOtpOptions, getPublicSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Astrify OTP",
  description:
    "Pembelian nomor virtual OTP tanpa registrasi akun menggunakan token pelacakan acak yang aman.",
};

export default async function OtpPage() {
  const user = await getCurrentUser();
  const settings = getPublicSettings();
  const options = getOtpOptions();

  return (
    <>
      <PublicNavbar user={user} />
      <main className="flex-1">
        <div className="container-page py-12 md:py-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] md:text-4xl">
              Astrify OTP
            </h1>
            <p className="text-sm leading-relaxed text-[#475467] md:text-base">
              Pembelian layanan OTP tanpa wajib login. Masukkan nama pelanggan, pilih
              opsi yang tersedia, dan pantau status pesanan melalui tautan bertoken
              aman.
            </p>
          </div>

          <OtpOrderClient
            options={options}
            otpConfigured={otpProviderAdapter.isConfigured()}
            paymentConfigured={paymentProviderAdapter.isConfigured()}
          />
        </div>
      </main>
      <PublicFooter settings={settings} />
    </>
  );
}
