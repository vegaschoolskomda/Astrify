# Astrify — Digital Services Platform

**Everything Digital, One Place.**

*Explore Without Login. Order Without Friction. Manage With One Account.*

## Arsitektur

- **Framework**: Next.js (App Router) + React + TypeScript
- **Styling**: Tailwind CSS v4
- **Database & ORM**: PostgreSQL + Prisma (`prisma/schema.prisma`, `prisma/seed.ts`)
- **Validation**: Zod
- **Icons**: Lucide React
- **Motion**: Framer Motion (`reducedMotion="user"`)
- **Backend**: Next.js Route Handlers (`src/app/api/**`) dan Server Components

## Kategori Layanan

1. **Professional Services (Tanpa Login, Formulir ke WhatsApp `083189121617`)**
   - `/services/website-development`
   - `/services/ui-ux-design`
   - `/services/software-development`
   - `/services/custom-solutions`
2. **Account-Based Services (Satu Akun Astrify)**
   - Astrify Router (`/dashboard/router`)
   - Astrify Bot (`/dashboard/bot`)
   - Astrify Payment (`/dashboard/payment`)
   - Astrify Cloud (`/dashboard/cloud`)
3. **Astrify OTP (Guest Checkout dengan Token Pelacakan Aman)**
   - `/otp`
   - `/otp/order/[orderCode]?token=...`

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Untuk mengaktifkan PostgreSQL via Prisma:

1. Isi `DATABASE_URL` pada `.env.local`.
2. Jalankan:

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

> Catatan: Apabila `DATABASE_URL` belum diatur, aplikasi berjalan menggunakan fallback penyimpanan lokal `.astrify-data.json` tanpa data transaksi palsu. Semua integrasi provider eksternal menampilkan status **Belum Dikonfigurasi** hingga environment variable terkait diisi di server.

## Skrip

- `npm run dev` — menjalankan server development
- `npm run typecheck` — pemeriksaan TypeScript (`tsc --noEmit`)
- `npm run lint` — pemeriksaan ESLint
- `npm run build` — build produksi Next.js
