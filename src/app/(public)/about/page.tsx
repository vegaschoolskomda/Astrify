import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TEAM_MEMBERS } from "@/lib/catalog";
import { getPublicSettings } from "@/lib/store";

export const metadata: Metadata = {
  title: "Tentang Astrify",
  description:
    "Mengenal konsep, prinsip akses, dan tim di balik platform layanan digital Astrify.",
};

export default function AboutPage() {
  const settings = getPublicSettings();

  return (
    <div className="container-page py-12 md:py-16 space-y-16">
      <section className="max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] md:text-4xl">
          Tentang {settings.brandName}
        </h1>
        <p className="text-lg font-medium text-[#0667C2]">{settings.slogan}</p>
        <p className="text-base leading-relaxed text-[#475467]">
          Astrify adalah platform layanan digital terpadu yang menyatukan jasa
          pengembangan teknologi dan produk digital berbasis akun dalam satu tempat.
          Kami merancang alur yang jujur dan mudah dipahami: pengunjung bebas
          mengeksplorasi layanan tanpa login, jasa profesional dipesan langsung ke
          WhatsApp melalui formulir khusus, dan seluruh layanan berbasis akun dikelola
          melalui satu dashboard pelanggan.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="surface-card p-6 space-y-2">
          <h2 className="text-lg font-semibold text-[#101828]">Visi</h2>
          <p className="text-sm leading-relaxed text-[#475467]">
            Menjadi ekosistem layanan digital yang rapi, transparan, dan mudah diakses
            bagi individu, UMKM, organisasi, dan developer di Indonesia.
          </p>
        </div>
        <div className="surface-card p-6 space-y-2">
          <h2 className="text-lg font-semibold text-[#101828]">Prinsip Kerja</h2>
          <p className="text-sm leading-relaxed text-[#475467]">
            {settings.brandStatement} Setiap integrasi pembayaran, AI API, bot, cloud,
            dan OTP wajib berjalan di atas provider resmi dan keamanan server-side.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-[#101828]">
            Tim Pengembang
          </h2>
          <p className="text-sm text-[#475467]">
            Orang-orang yang membangun dan memelihara ekosistem Astrify.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.slug} className="surface-card overflow-hidden">
              <div className="aspect-square w-full overflow-hidden bg-[#F7F8FA] border-b border-[#E5E7EB]">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1">
                <h3 className="text-base font-semibold text-[#101828]">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-[#0667C2]">
                  {member.role}
                </p>
                <p className="pt-1 text-sm leading-relaxed text-[#475467]">
                  {member.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="surface-card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-[#101828]">
            Ingin mendiskusikan kebutuhan digitalmu?
          </h2>
          <p className="text-sm text-[#475467]">
            Pilih layanan dan isi formulir pemesanan agar pesanmu tersusun otomatis
            ke WhatsApp Astrify.
          </p>
        </div>
        <Link href="/services" className="btn-primary shrink-0">
          Lihat Katalog Layanan
        </Link>
      </section>
    </div>
  );
}
