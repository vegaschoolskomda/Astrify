# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# ASTRIFY — DIGITAL SERVICES PLATFORM

**Versi:** 2.0  
**Status:** Final Planning  
**Framework:** Next.js Fullstack  
**Language:** TypeScript  
**Database:** PostgreSQL  
**ORM:** Prisma  
**Platform:** Responsive Web Application

---

# 1. PROJECT OVERVIEW

## 1.1 Nama Produk

Astrify — Digital Services Platform.

## 1.2 Deskripsi Produk

Astrify merupakan platform layanan digital yang menyediakan berbagai kebutuhan teknologi dalam satu ekosistem.

Platform ini tidak hanya berfokus pada jasa pembuatan website, tetapi juga menyediakan layanan API AI, WhatsApp Bot, Payment Gateway, Virtual OTP, serta Cloud dan Hosting.

Astrify dirancang agar pengguna dapat menjelajahi seluruh layanan tanpa harus membuat akun terlebih dahulu.

Namun, beberapa layanan yang memiliki sistem berlangganan, penggunaan saldo, maupun pengelolaan layanan mewajibkan pengguna untuk login agar dapat mengakses dashboard dan memantau status layanan.

## 1.3 Tujuan Produk

1. Menyatukan berbagai layanan digital dalam satu platform.
2. Mempermudah pelanggan menemukan dan memesan layanan.
3. Mengurangi proses pemesanan manual yang tidak terstruktur.
4. Menyediakan dashboard pelanggan untuk pengelolaan layanan.
5. Menyediakan sistem administrasi terpusat.
6. Membangun ekosistem layanan digital yang dapat dikembangkan.

# 2. KONSEP UTAMA PLATFORM

Astrify memiliki tiga jenis akses utama.

## 2.1 Public Access

Pengunjung dapat:
- Melihat halaman utama.
- Melihat katalog layanan.
- Melihat detail setiap layanan.
- Melihat harga dan paket yang tersedia.
- Melihat informasi perusahaan.
- Menghubungi Astrify.
- Melakukan konsultasi jasa melalui WhatsApp.

Pengunjung tidak diwajibkan login atau registrasi untuk aktivitas tersebut.

## 2.2 Account-Based Services

Layanan tertentu mewajibkan pengguna mempunyai akun.

Setelah login, pengguna dapat:
- Memesan layanan.
- Melakukan pembayaran.
- Melihat status pesanan.
- Melihat masa aktif layanan.
- Mengelola layanan.
- Melihat riwayat transaksi.
- Mengakses dashboard masing-masing layanan.

## 2.3 Guest OTP Purchase

Pembelian nomor virtual OTP menjadi pengecualian.

Pengguna tidak perlu:
- Membuat akun.
- Login.
- Mengisi profil lengkap.

Pengguna cukup mengisi nama pemesan, memilih layanan atau nomor yang tersedia, melakukan pembayaran, kemudian memperoleh nomor virtual dan memantau proses penerimaan OTP.

Layanan ini hanya boleh digunakan untuk kebutuhan yang sah dan platform yang mendukung penggunaan nomor virtual. Tidak boleh digunakan untuk penyalahgunaan verifikasi, penipuan, atau menghindari pengamanan akun.

# 3. DAFTAR LAYANAN ASTRIFY

Astrify memiliki beberapa kategori layanan utama.

## 3.1 Astrify Website Development

**Kategori:** Professional Services

Layanan pembuatan website untuk individu, UMKM, organisasi, maupun perusahaan.

Jenis layanan:
- Landing Page.
- Company Profile.
- Personal Portfolio.
- Website Sekolah.
- Website Organisasi.
- Dashboard Admin.
- Website Custom.
- Sistem Informasi.

### Sistem Pemesanan

Tidak wajib login.

Pengguna menekan tombol "Konsultasi Sekarang", kemudian mengisi formulir khusus.

Formulir:
- Nama lengkap.
- Nama bisnis atau organisasi.
- Nomor WhatsApp.
- Jenis website.
- Deskripsi kebutuhan.
- Referensi desain.
- Estimasi budget.
- Target penyelesaian.

Setelah menekan tombol kirim, sistem mengarahkan pengguna ke WhatsApp Astrify.

Pesan WhatsApp otomatis disusun berdasarkan jawaban formulir.

## 3.2 Astrify Router

**Kategori:** API Services  
**Authentication:** Wajib login.

Layanan API AI dengan sistem harga Rupiah.

Fitur:
- Akses API AI.
- Daftar model yang tersedia.
- Informasi harga setiap model.
- API Key Management.
- Riwayat penggunaan.
- Statistik pemakaian.
- Pengelolaan saldo.
- Top Up mulai Rp1.000.
- Dokumentasi API.
- Monitoring penggunaan API.

### Sistem Pemesanan

Pengguna dapat melihat informasi layanan tanpa login.

Untuk menggunakan layanan, pengguna harus login dan membuat API Key melalui dashboard.

Pengguna dapat melakukan top up dan memantau penggunaan saldo.

## 3.3 Astrify Bot

**Kategori:** Automation Services  
**Authentication:** Wajib login.

Layanan bot WhatsApp untuk kebutuhan pribadi, grup, dan toko.

Jenis layanan:
- Personal Bot.
- Group Bot.
- Store Bot.

Fitur:
- Katalog paket bot.
- Pemesanan paket.
- Pengelolaan instance bot.
- Status koneksi.
- Status berlangganan.
- Informasi masa aktif.
- Informasi penggunaan.
- Pengaturan bot.
- Riwayat pembayaran.
- Perpanjangan layanan.

### Sistem Pemesanan

Pengguna harus login sebelum memesan.

Setelah memilih paket, pengguna mengisi konfigurasi yang dibutuhkan dan melakukan pembayaran.

Status layanan dapat dipantau melalui dashboard.

## 3.4 Astrify Payment

**Kategori:** Payment Services  
**Authentication:** Wajib login.

Layanan integrasi pembayaran QRIS untuk kebutuhan penerimaan pembayaran.

Fitur:
- Informasi paket layanan.
- Pengajuan layanan.
- Integrasi pembayaran.
- Dashboard transaksi.
- Status pembayaran.
- Riwayat transaksi.
- Monitoring pembayaran.
- Dokumentasi integrasi.

### Sistem Pemesanan

Pengguna harus login untuk mengajukan layanan dan melihat status pengajuan.

Integrasi QRIS wajib menggunakan penyedia pembayaran resmi dan skema merchant yang sah. Astrify tidak menyediakan penyewaan identitas merchant atau fasilitas untuk menghindari proses verifikasi penyedia pembayaran.

## 3.5 Astrify OTP

**Kategori:** Virtual Number Services  
**Authentication:** Guest Checkout diperbolehkan.

Layanan nomor virtual untuk penerimaan kode OTP pada platform yang didukung.

Fitur:
- Katalog layanan yang tersedia.
- Daftar nomor yang tersedia.
- Harga per nomor.
- Pemilihan layanan.
- Pemesanan tanpa akun.
- Pembayaran.
- Penerbitan nomor virtual.
- Monitoring status OTP.
- Riwayat transaksi berdasarkan kode pesanan.

### Alur Pembelian

1. Pengguna membuka halaman Astrify OTP.
2. Memilih platform yang didukung.
3. Memilih nomor yang tersedia.
4. Mengisi nama pemesan.
5. Sistem menampilkan ringkasan harga.
6. Pengguna melakukan pembayaran.
7. Sistem memvalidasi pembayaran.
8. Nomor virtual diberikan.
9. Pengguna menunggu kode OTP.
10. Sistem menampilkan OTP apabila diterima dari penyedia.

Pengguna mendapatkan kode pesanan atau akses pelacakan yang aman untuk memantau status transaksi tanpa harus membuat akun.

Sistem harus memiliki batas waktu, mekanisme pembatalan, dan kebijakan pengembalian dana yang jelas apabila nomor tidak tersedia atau OTP tidak berhasil diterima.

## 3.6 Astrify Cloud

**Kategori:** Cloud Infrastructure  
**Authentication:** Wajib login.

Layanan server dan hosting untuk kebutuhan pengembangan aplikasi maupun website.

Jenis layanan:
- Web Hosting.
- VPS.
- Application Hosting.
- Database Hosting.
- Cloud Server.

Fitur:
- Katalog paket.
- Spesifikasi server.
- Pemesanan layanan.
- Informasi masa aktif.
- Status server.
- Informasi penggunaan resource.
- Detail konfigurasi.
- Perpanjangan layanan.
- Riwayat pembayaran.

### Sistem Pemesanan

Pengguna harus login sebelum melakukan pemesanan.

Setelah pembayaran dikonfirmasi, pengguna dapat melihat proses provisioning dan informasi layanan melalui dashboard.

# 4. SISTEM PEMESANAN BERDASARKAN LAYANAN

Setiap layanan memiliki mekanisme pemesanan yang berbeda.

| Layanan | Login | Pemesanan |
|---|---|---|
| Website Development | Tidak | Formulir → WhatsApp |
| Router | Ya | Dashboard |
| Bot | Ya | Dashboard |
| Payment | Ya | Dashboard |
| OTP | Tidak wajib | Guest Checkout |
| Cloud | Ya | Dashboard |

## 4.1 WhatsApp Order System

Digunakan khusus untuk jasa profesional.

Alur:

1. Pengguna membuka detail layanan.
2. Menekan tombol konsultasi.
3. Mengisi formulir.
4. Sistem melakukan validasi.
5. Sistem menyusun pesan berdasarkan formulir.
6. Pengguna diarahkan ke WhatsApp.
7. Pengguna mengirim pesan secara manual.

Penting: sistem tidak boleh menganggap pesanan sudah terkirim hanya karena pengguna diarahkan ke WhatsApp.

## 4.2 Dynamic Service Forms

Setiap layanan profesional harus mempunyai formulir berbeda.

Contoh:

**Website Development**
- Jenis website.
- Fitur yang diperlukan.
- Referensi desain.
- Budget.
- Deadline.

**Custom Development**
- Jenis sistem.
- Deskripsi kebutuhan.
- Target pengguna.
- Integrasi yang diperlukan.
- Estimasi budget.

**Konsultasi Teknologi**
- Topik konsultasi.
- Kendala.
- Teknologi yang digunakan.
- Jadwal konsultasi.

Semua formulir menggunakan sistem konfigurasi agar dapat dikelola melalui admin.

# 5. SISTEM AUTENTIKASI

## 5.1 User Authentication

Menyediakan:
- Register.
- Login.
- Logout.
- Forgot Password.
- Reset Password.
- Session Management.

## 5.2 User Roles

Terdapat tiga jenis role:

**Guest**
- Mengakses halaman publik.
- Melihat layanan.
- Mengisi formulir konsultasi.
- Membeli nomor OTP.

**Customer**
- Mengakses dashboard.
- Memesan layanan yang membutuhkan akun.
- Melihat transaksi.
- Mengelola layanan.

**Admin**
- Mengakses dashboard administrator.
- Mengelola layanan.
- Mengelola produk paket digital.
- Mengelola pelanggan.
- Mengelola pesanan.
- Mengelola pembayaran.
- Mengelola konten website.

# 6. HALAMAN WEBSITE

## 6.1 Public Website

### Homepage (/)

Komponen:
- Navbar.
- Hero Section.
- Introduction Astrify.
- Layanan Unggulan.
- Semua Kategori Layanan.
- Keunggulan Astrify.
- Cara Kerja.
- Statistik atau informasi pendukung.
- FAQ.
- Call to Action.
- Footer.

### Services (/services)

Menampilkan seluruh katalog layanan Astrify.

Kategori:
- Website Development.
- API Services.
- Automation.
- Payment Services.
- Virtual Number.
- Cloud Infrastructure.

### Service Detail (/services/[slug])

Menampilkan:
- Nama layanan.
- Deskripsi.
- Keunggulan.
- Fitur.
- Paket.
- Harga.
- Cara kerja.
- FAQ.
- Tombol pemesanan sesuai mekanisme layanan.

### About (/about)

Informasi mengenai Astrify, visi, misi, dan profil tim.

### Contact (/contact)

Informasi kontak, WhatsApp, dan formulir pertanyaan.

## 6.2 Authentication Pages

- /login
- /register
- /forgot-password
- /reset-password

## 6.3 Customer Dashboard

- /dashboard
- /dashboard/services
- /dashboard/orders
- /dashboard/transactions
- /dashboard/profile
- /dashboard/settings

### Dashboard Router

- /dashboard/router
- /dashboard/router/api-keys
- /dashboard/router/usage
- /dashboard/router/topup

### Dashboard Bot

- /dashboard/bot
- /dashboard/bot/instances
- /dashboard/bot/subscriptions

### Dashboard Payment

- /dashboard/payment
- /dashboard/payment/applications
- /dashboard/payment/transactions

### Dashboard Cloud

- /dashboard/cloud
- /dashboard/cloud/instances
- /dashboard/cloud/billing

### OTP Guest Tracking

- /otp
- /otp/order/[orderCode]

## 6.4 Admin Dashboard

- /admin
- /admin/services
- /admin/categories
- /admin/packages
- /admin/orders
- /admin/customers
- /admin/payments
- /admin/otp
- /admin/content
- /admin/faq
- /admin/settings

# 7. DESAIN UI/UX

## 7.1 Design Direction

Astrify menggunakan desain modern, profesional, minimalis, dan berorientasi pada layanan teknologi.

Karakter desain:
- Clean.
- Modern.
- Minimalist.
- Professional.
- Responsive.
- Easy to Navigate.

## 7.2 Color Palette

Warna utama:
- Primary Blue: #087BE5
- Dark: #101828
- Background: #F7F8FA
- Surface: #FFFFFF
- Secondary Text: #667085
- Border: #E5E7EB

Warna dapat disesuaikan melalui design system.

## 7.3 Typography

Menggunakan font modern seperti:
- Inter.
- Geist Sans.

## 7.4 Komponen UI

- Navbar.
- Dropdown Menu.
- Service Cards.
- Pricing Cards.
- Form Components.
- Modal.
- Accordion.
- Dashboard Sidebar.
- Data Table.
- Status Badge.
- Notification.
- Pagination.
- Toast.
- Loading Skeleton.

## 7.5 Responsiveness

Mendukung:
- Desktop.
- Laptop.
- Tablet.
- Smartphone.

Prioritaskan tampilan mobile tanpa mengorbankan pengalaman desktop.

# 8. SISTEM ADMINISTRATOR

Administrator memiliki kendali terhadap seluruh konten dan layanan.

Fitur utama:

### Service Management
- Tambah layanan.
- Edit layanan.
- Hapus layanan.
- Aktif/nonaktif layanan.
- Mengelola kategori.
- Mengelola harga dan paket.
- Mengelola formulir per layanan.

### Order Management
- Melihat semua pesanan.
- Melihat detail pelanggan.
- Memperbarui status pesanan.
- Melihat tanggal pemesanan.
- Mengelola pesanan konsultasi.
- Melihat riwayat perubahan status.

### Customer Management
- Melihat pelanggan.
- Mengelola akun.
- Mengubah role sesuai kewenangan.
- Menonaktifkan akun.

### Payment Management
- Melihat transaksi.
- Memverifikasi pembayaran sesuai integrasi.
- Melihat status pembayaran.
- Mengelola refund sesuai kebijakan.

### Content Management
- Mengubah homepage.
- Mengelola FAQ.
- Mengubah informasi perusahaan.
- Mengelola banner.
- Mengelola informasi kontak.

# 9. DATABASE DESIGN

Menggunakan PostgreSQL dengan Prisma ORM.

Tabel utama:

1. users
2. accounts
3. sessions
4. service_categories
5. services
6. service_packages
7. service_forms
8. service_form_fields
9. orders
10. order_form_responses
11. transactions
12. subscriptions
13. service_instances
14. api_keys
15. usage_logs
16. otp_orders
17. otp_providers
18. notifications
19. faqs
20. site_settings
21. audit_logs

Database harus mendukung relasi antar layanan, pelanggan, pesanan, transaksi, dan status operasional.

API Key dan kredensial sensitif harus disimpan menggunakan mekanisme keamanan yang sesuai, bukan dalam bentuk teks biasa.

# 10. TECHNOLOGY STACK

## Framework Utama

Next.js dengan App Router.

## Programming Language

TypeScript.

## Frontend

- React.
- Tailwind CSS.
- Lucide React.
- Framer Motion.

## Backend

- Next.js Route Handlers.
- Next.js Server Actions.
- Server Components.
- Server-side business logic.

## Database

- PostgreSQL.
- Prisma ORM.

## Authentication

- Auth.js atau sistem autentikasi berbasis session yang aman.

## Validation

- Zod.

## Integrations

- WhatsApp Click to Chat.
- Payment Gateway API.
- AI Provider API.
- WhatsApp Bot Provider API.
- Cloud Provider API.
- Virtual Number Provider API.

Seluruh integrasi harus melalui backend Next.js. API secret tidak boleh dikirim ke browser.

Tidak menggunakan NestJS, Express, Laravel, atau framework backend lainnya.

# 11. SECURITY REQUIREMENTS

1. Password harus di-hash.
2. Session harus dikelola secara aman.
3. Admin wajib memiliki otorisasi khusus.
4. Semua API harus memvalidasi input.
5. Setiap akses dashboard harus memeriksa autentikasi dan kepemilikan data.
6. Payment webhook harus diverifikasi tanda tangannya.
7. Mencegah duplikasi transaksi.
8. Rate limiting untuk endpoint sensitif.
9. Melindungi API Key.
10. Menggunakan HTTPS.
11. Melakukan audit log untuk tindakan administratif.
12. Mencegah pengguna mengakses layanan milik pelanggan lain.
13. OTP guest tracking harus menggunakan token akses acak yang tidak mudah ditebak.

# 12. NON-FUNCTIONAL REQUIREMENTS

- Website memiliki performa yang baik.
- SEO-friendly.
- Responsive.
- Mudah dikembangkan.
- Struktur kode modular.
- Komponen dapat digunakan ulang.
- Database terstruktur.
- Error handling konsisten.
- Mendukung integrasi API eksternal.
- Memiliki logging dan monitoring.
- Memiliki mekanisme backup database.

# 13. DEVELOPMENT PHASE

## Phase 1 — Foundation
- Setup Next.js.
- Setup TypeScript.
- Setup Tailwind CSS.
- Setup Prisma.
- Setup PostgreSQL.
- Setup struktur folder.
- Setup komponen dasar.

## Phase 2 — Public Website
- Homepage.
- Navbar.
- Footer.
- Katalog layanan.
- Detail layanan.
- About.
- Contact.
- Responsive design.

## Phase 3 — Service Ordering
- Dynamic form builder.
- WhatsApp order generator.
- Service-specific order forms.
- OTP guest checkout.
- Order tracking.

## Phase 4 — Authentication
- Register.
- Login.
- Session.
- Role management.
- Protected routes.

## Phase 5 — Customer Dashboard
- Dashboard utama.
- Router.
- Bot.
- Payment.
- Cloud.
- Order history.
- Transaction history.

## Phase 6 — Integrations
- Payment Gateway.
- AI API.
- WhatsApp Bot.
- Cloud Provider.
- Virtual Number Provider.

## Phase 7 — Admin Dashboard
- Service management.
- Package management.
- Customer management.
- Order management.
- Payment management.
- Content management.

## Phase 8 — Testing & Deployment
- Functional testing.
- Security testing.
- Responsive testing.
- API testing.
- Payment webhook testing.
- Production deployment.

# 14. ACCEPTANCE CRITERIA

Platform dianggap memenuhi kebutuhan apabila:

1. Pengunjung dapat menjelajahi website tanpa login.
2. Pengunjung dapat melihat seluruh katalog layanan.
3. Jasa profesional mempunyai formulir pemesanan tersendiri.
4. Formulir jasa dapat menghasilkan pesan WhatsApp secara otomatis.
5. Router mewajibkan login untuk penggunaan layanan.
6. Bot mewajibkan login untuk penggunaan layanan.
7. Payment mewajibkan login untuk pengelolaan layanan.
8. Cloud mewajibkan login untuk pengelolaan layanan.
9. OTP dapat dibeli tanpa registrasi.
10. OTP memiliki sistem pembayaran dan pelacakan.
11. Pelanggan dapat melihat status layanan melalui dashboard.
12. Admin dapat mengelola seluruh layanan.
13. Admin dapat mengelola pesanan dan transaksi.
14. Website responsif pada perangkat desktop dan mobile.
15. Seluruh aplikasi menggunakan Next.js sebagai satu-satunya framework.

# 15. FINAL PRODUCT VISION

Astrify bukan sekadar website jasa pembuatan website.

Astrify merupakan sebuah ekosistem layanan digital yang menggabungkan kebutuhan pengembangan website, API AI, otomatisasi WhatsApp, integrasi pembayaran, nomor virtual, dan infrastruktur cloud.

Prinsip utama platform:

**Explore Without Login. Order Without Friction. Manage With One Account.**

Pengunjung bebas menjelajahi layanan, pelanggan dapat mengelola layanan melalui satu akun, dan administrator memiliki kendali terpusat atas keseluruhan ekosistem Astrify.