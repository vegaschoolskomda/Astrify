# ASTRIFY — ALUR & KONSEP PLATFORM

**Document:** alur-konsep.md  
**Project:** Astrify  
**Version:** 1.0  
**Architecture:** Fullstack Next.js  
**Database:** PostgreSQL  
**ORM:** Prisma  
**Status:** Development Reference

---

# 1. GAMBARAN UMUM

Astrify merupakan platform Digital Services yang menyediakan berbagai produk dan layanan teknologi dalam satu website.

Platform memiliki konsep utama:

**Explore Without Login. Order Without Friction. Manage With One Account.**

Artinya:

- Pengunjung bebas menjelajahi seluruh layanan tanpa login.
- Jasa profesional dapat dipesan melalui formulir yang diarahkan ke WhatsApp.
- Layanan berbasis akun mengharuskan pengguna login sebelum melakukan pembelian dan pengelolaan.
- Pembelian nomor OTP kosong dapat dilakukan tanpa login.
- Pelanggan memiliki satu akun untuk mengelola seluruh layanan yang dimiliki.
- Administrator mengelola keseluruhan sistem melalui dashboard khusus.

# 2. STRUKTUR UTAMA PLATFORM

Astrify dibagi menjadi empat bagian utama:

1. Public Website.
2. Customer Authentication & Dashboard.
3. Guest OTP Purchase System.
4. Administrator Dashboard.

Masing-masing bagian mempunyai alur dan hak akses berbeda.

---

# 3. PUBLIC WEBSITE FLOW

Public Website merupakan halaman yang dapat diakses siapa saja tanpa autentikasi.

## 3.1 Homepage

Route: `/`

Alur:

Pengunjung membuka website Astrify.

Kemudian pengunjung melihat:

- Navbar.
- Hero Section.
- Introduction Astrify.
- Featured Services.
- Product Categories.
- Why Choose Astrify.
- How It Works.
- FAQ.
- Contact.
- Footer.

CTA utama:

- Explore Services.
- Get Started.
- Contact Us.

Pengunjung dapat langsung membuka katalog layanan.

## 3.2 Services Catalog

Route: `/services`

Halaman menampilkan seluruh layanan Astrify.

Kategori layanan:

### Professional Services
- Website Development.
- UI/UX Design.
- Software Development.
- Custom Technology Solutions.

### Digital Products
- Astrify Router.
- Astrify Bot.
- Astrify Payment.
- Astrify OTP.
- Astrify Cloud.

Setiap layanan memiliki:
- Nama.
- Deskripsi.
- Icon.
- Kategori.
- Fitur.
- Harga atau informasi paket.
- Status ketersediaan.
- Tombol tindakan.

Tombol tindakan menyesuaikan jenis layanan.

Contoh:

- Website Development → Order Service.
- Astrify Router → Explore Router.
- Astrify Bot → Explore Bot.
- Astrify OTP → Buy Number.
- Astrify Cloud → View Packages.

## 3.3 Service Detail

Route: `/services/[slug]`

Setiap layanan memiliki halaman detail masing-masing.

Komponen:

1. Service Header.
2. Service Description.
3. Features.
4. Pricing.
5. Packages.
6. Requirements.
7. How It Works.
8. FAQ.
9. CTA.

Tombol CTA harus mengikuti mekanisme transaksi layanan yang bersangkutan.

---

# 4. PROFESSIONAL SERVICES FLOW

Professional Services merupakan jasa yang dapat dipesan tanpa akun.

Mekanisme utama:

**Pilih Jasa → Isi Formulir → Validasi → WhatsApp → Kirim Pesan.**

Jasa yang termasuk kategori ini:

- Website Development.
- UI/UX Design.
- Software Development.
- Custom Technology Solutions.

## 4.1 Website Development

Route:

`/services/website-development`

Alur:

1. Pengunjung membuka detail Website Development.
2. Pengunjung memilih jenis website.
3. Pengunjung menekan tombol Order Service.
4. Sistem membuka formulir pemesanan.
5. Pengunjung mengisi informasi proyek.
6. Sistem memvalidasi formulir.
7. Pengunjung menekan tombol Continue to WhatsApp.
8. Sistem membuat pesan otomatis.
9. Browser membuka WhatsApp.
10. Pengunjung mengirim pesan secara manual.

Formulir:

- Nama lengkap.
- Nomor WhatsApp.
- Nama proyek.
- Jenis website.
- Deskripsi kebutuhan.
- Fitur yang dibutuhkan.
- Referensi desain.
- Budget.
- Target pengerjaan.

## 4.2 UI/UX Design

Route:

`/services/ui-ux-design`

Alur:

1. Pengunjung membuka layanan UI/UX Design.
2. Memilih jenis desain.
3. Mengisi formulir khusus.
4. Sistem memvalidasi data.
5. Sistem membuat pesan WhatsApp.
6. Pengunjung diarahkan ke WhatsApp.
7. Pengunjung mengirim permintaan konsultasi.

Formulir:

- Nama lengkap.
- Nomor WhatsApp.
- Nama proyek.
- Jenis desain.
- Platform.
- Jumlah halaman atau screen.
- Referensi desain.
- Budget.
- Catatan.

## 4.3 Software Development

Route:

`/services/software-development`

Formulir:

- Nama lengkap.
- Nomor WhatsApp.
- Nama proyek.
- Jenis software.
- Deskripsi sistem.
- Fitur utama.
- Teknologi pilihan.
- Kebutuhan API.
- Budget.
- Target penyelesaian.

Alur pemesanan sama dengan jasa Website Development, tetapi template WhatsApp harus disesuaikan dengan kebutuhan software.

## 4.4 Custom Technology Solutions

Route:

`/services/custom-solutions`

Formulir:

- Nama lengkap.
- Nomor WhatsApp.
- Nama bisnis atau proyek.
- Kategori kebutuhan.
- Deskripsi permasalahan.
- Solusi yang diharapkan.
- Budget.
- Catatan tambahan.

CTA:

`Consult Now`

## 4.5 WhatsApp Message Generator

Seluruh jasa menggunakan satu mekanisme WhatsApp generator.

Namun, setiap layanan memiliki template pesan sendiri.

Contoh hasil pesan:

Halo Astrify, saya ingin berkonsultasi mengenai Website Development.

Nama: Vega  
Proyek: Personal Portfolio  
Jenis Website: Portfolio  
Deskripsi: Website portfolio personal  
Budget: Rp...  
Target: ...

Mohon informasi lebih lanjut mengenai layanan ini.

Ketentuan:

- Pesan dibentuk berdasarkan formulir.
- Data harus divalidasi.
- Pesan menggunakan URL encoding.
- Nomor WhatsApp tujuan berasal dari konfigurasi Astrify.
- Pengunjung harus menekan tombol kirim sendiri di WhatsApp.
- Sistem tidak boleh menganggap order berhasil hanya karena WhatsApp terbuka.

---

# 5. ACCOUNT-BASED SERVICES FLOW

Layanan berikut mewajibkan login:

1. Astrify Router.
2. Astrify Bot.
3. Astrify Payment.
4. Astrify Cloud.

Pengunjung tetap dapat melihat detail layanan dan harga tanpa login.

Namun, untuk melakukan pembelian, mengelola layanan, serta melihat status layanan, pengguna wajib login.

Alur umum:

Pengunjung → Detail Layanan → Pilih Paket → Login/Register → Dashboard → Checkout → Pembayaran → Aktivasi → Monitoring.

## 5.1 Astrify Router

Route:

`/services/astrify-router`

Alur:

1. Pengunjung membuka halaman Router.
2. Melihat deskripsi dan harga.
3. Menekan tombol Get Started.
4. Sistem memeriksa status autentikasi.
5. Jika belum login, diarahkan ke Login.
6. Jika belum memiliki akun, pengguna dapat Register.
7. Setelah login, pengguna kembali ke halaman Router.
8. Pengguna memilih paket atau melakukan top up.
9. Sistem membuat transaksi.
10. Pengguna melakukan pembayaran.
11. Backend memverifikasi pembayaran.
12. Saldo diperbarui.
13. Pengguna dapat membuat API Key.
14. Pengguna memantau penggunaan API melalui dashboard.

Dashboard Router:

- Balance.
- API Keys.
- Usage Statistics.
- Model Information.
- Request History.
- Transaction History.
- Documentation.

## 5.2 Astrify Bot

Route:

`/services/astrify-bot`

Alur:

1. Pengunjung membuka halaman Bot.
2. Memilih jenis bot.
3. Melihat paket.
4. Menekan tombol Order Now.
5. Sistem memeriksa login.
6. Jika belum login, diarahkan ke Login.
7. Setelah login, pengguna memilih paket.
8. Pengguna mengisi konfigurasi bot.
9. Sistem membuat pesanan.
10. Pengguna melakukan pembayaran.
11. Sistem memverifikasi transaksi.
12. Proses aktivasi bot dimulai.
13. Dashboard menampilkan status bot.

Dashboard Bot:

- My Bots.
- Bot Instance.
- Connection Status.
- Subscription Status.
- Expiration Date.
- Bot Configuration.
- Transaction History.

Status bot:

- Pending.
- Processing.
- Connected.
- Disconnected.
- Expired.
- Suspended.

## 5.3 Astrify Payment

Route:

`/services/astrify-payment`

Alur:

1. Pengunjung membuka halaman Payment.
2. Melihat informasi layanan.
3. Memilih paket.
4. Menekan tombol Get Started.
5. Sistem memeriksa login.
6. Jika belum login, diarahkan ke Login.
7. Setelah login, pengguna mengisi informasi bisnis dan kebutuhan integrasi.
8. Sistem menyimpan pengajuan.
9. Pengguna melakukan pembayaran jika diperlukan.
10. Admin atau sistem melakukan proses aktivasi.
11. Status layanan ditampilkan di dashboard.

Dashboard Payment:

- Payment Services.
- Applications.
- Activation Status.
- Transaction Overview.
- Integration Documentation.
- Transaction History.

Status pengajuan:

- Pending.
- Under Review.
- Approved.
- Rejected.
- Processing.
- Active.

Seluruh integrasi pembayaran harus menggunakan penyedia yang berwenang.

## 5.4 Astrify Cloud

Route:

`/services/astrify-cloud`

Alur:

1. Pengunjung membuka halaman Cloud.
2. Melihat pilihan hosting dan server.
3. Memilih paket.
4. Menekan tombol Order Now.
5. Sistem memeriksa autentikasi.
6. Jika belum login, diarahkan ke Login.
7. Pengguna memilih spesifikasi.
8. Sistem membuat pesanan.
9. Pengguna melakukan pembayaran.
10. Sistem memverifikasi pembayaran.
11. Proses provisioning dimulai.
12. Informasi server muncul di dashboard.

Dashboard Cloud:

- My Instances.
- Server Status.
- Resource Usage.
- Package Information.
- Expiration Date.
- Billing.
- Renewal.

Status server:

- Pending.
- Provisioning.
- Running.
- Stopped.
- Suspended.
- Expired.

---

# 6. ASTRIFY OTP FLOW

Astrify OTP memiliki mekanisme khusus.

Pembelian nomor kosong tidak membutuhkan akun.

Route:

`/services/astrify-otp`

## 6.1 OTP Purchase

Alur:

1. Pengunjung membuka halaman OTP.
2. Memilih negara yang tersedia.
3. Memilih platform yang didukung.
4. Sistem menampilkan nomor atau stok yang tersedia.
5. Pengunjung memilih produk.
6. Pengunjung mengisi nama.
7. Sistem menampilkan ringkasan pesanan.
8. Pengunjung menekan Buy Now.
9. Sistem membuat order ID dan token pelacakan rahasia.
10. Sistem mengarahkan ke halaman pembayaran.
11. Pengunjung menyelesaikan pembayaran.
12. Backend memverifikasi pembayaran.
13. Sistem meminta alokasi nomor kepada provider.
14. Nomor diberikan kepada pelanggan.
15. Pengguna diarahkan ke halaman tracking.
16. Pengguna menunggu OTP.

## 6.2 OTP Tracking

Route:

`/otp/order/[orderCode]`

Akses menggunakan secure tracking token.

Informasi:

- Nama pemesan.
- Order ID.
- Platform.
- Negara.
- Nomor virtual.
- Payment Status.
- OTP Status.
- Expiration Time.

Status OTP:

- Pending Payment.
- Paid.
- Number Allocated.
- Waiting OTP.
- OTP Received.
- Completed.
- Expired.
- Failed.
- Refunded.

Pengguna tidak perlu membuat akun untuk melihat status transaksi.

Halaman tracking tidak boleh dapat diakses hanya dengan mengetahui Order ID.

Token harus disimpan dan diverifikasi secara aman.

OTP hanya ditampilkan untuk penggunaan yang sah dan didukung provider.

---

# 7. AUTHENTICATION FLOW

Route:

- `/login`
- `/register`
- `/forgot-password`

## 7.1 Register

1. Pengguna membuka halaman Register.
2. Mengisi nama.
3. Mengisi email.
4. Mengisi password.
5. Sistem memvalidasi data.
6. Sistem membuat akun.
7. Pengguna diarahkan ke Dashboard.

## 7.2 Login

1. Pengguna memasukkan email dan password.
2. Backend memvalidasi kredensial.
3. Sistem membuat session.
4. Pengguna diarahkan ke dashboard atau kembali ke halaman tujuan sebelumnya.

## 7.3 Logout

1. Pengguna menekan Logout.
2. Sistem menghapus atau mengakhiri session.
3. Pengguna diarahkan ke Homepage.

---

# 8. CUSTOMER DASHBOARD FLOW

Route:

`/dashboard`

Dashboard merupakan pusat pengelolaan seluruh layanan pelanggan.

Satu akun dapat memiliki beberapa layanan sekaligus.

## 8.1 Dashboard Overview

Menampilkan:

- Welcome Message.
- Account Information.
- Active Services.
- Recent Orders.
- Recent Transactions.
- Notifications.

## 8.2 My Services

Menampilkan layanan yang dimiliki pengguna:

- Astrify Router.
- Astrify Bot.
- Astrify Payment.
- Astrify Cloud.

Pengguna dapat membuka masing-masing layanan untuk melihat detailnya.

## 8.3 My Orders

Menampilkan:

- Order ID.
- Nama layanan.
- Tanggal pesanan.
- Total pembayaran.
- Status pembayaran.
- Status pesanan.

## 8.4 Transactions

Menampilkan seluruh transaksi pengguna.

## 8.5 Profile

Pengguna dapat mengelola:

- Nama.
- Email.
- Nomor WhatsApp.
- Password.
- Informasi akun.

Pengguna hanya dapat mengakses data miliknya sendiri.

---

# 9. ADMIN DASHBOARD FLOW

Route:

`/admin`

Admin memiliki akses untuk mengelola seluruh sistem Astrify.

## 9.1 Dashboard Overview

Menampilkan:

- Total Users.
- Total Services.
- Total Orders.
- Pending Orders.
- Successful Transactions.
- Recent Activities.

## 9.2 Service Management

Admin dapat:

- Menambah layanan.
- Mengedit layanan.
- Menghapus layanan.
- Mengatur harga.
- Mengatur kategori.
- Mengatur status publikasi.
- Mengatur formulir jasa.
- Mengatur template WhatsApp.

## 9.3 Product Management

Admin dapat:

- Mengelola paket Router.
- Mengelola paket Bot.
- Mengelola paket Payment.
- Mengelola paket Cloud.
- Mengelola informasi OTP.

## 9.4 Order Management

Admin dapat:

- Melihat pesanan.
- Melihat formulir jasa.
- Melihat data pelanggan.
- Mengubah status pesanan.
- Melihat riwayat pesanan.

Catatan: Pesanan jasa yang diteruskan ke WhatsApp tetap merupakan permintaan konsultasi, bukan otomatis pesanan terkonfirmasi. Admin dapat mencatat status tindak lanjut secara terpisah.

## 9.5 Customer Management

Admin dapat:

- Melihat pengguna.
- Melihat layanan yang dimiliki.
- Melihat riwayat transaksi.
- Mengelola status akun.

## 9.6 Transaction Management

Admin dapat:

- Melihat transaksi.
- Melihat nominal.
- Melihat metode pembayaran.
- Melihat status pembayaran.
- Melihat riwayat pembayaran.

Status pembayaran harus berdasarkan hasil verifikasi server, bukan input manual pelanggan.

## 9.7 OTP Management

Admin dapat:

- Mengelola provider.
- Melihat pesanan OTP.
- Melihat stok yang tersedia.
- Melihat status alokasi.
- Memantau status OTP.
- Mengelola refund sesuai kebijakan.

---

# 10. GLOBAL USER JOURNEY

Secara keseluruhan, pengunjung Astrify mempunyai tiga jalur utama.

## Jalur A — Pemesanan Jasa

Homepage → Services → Service Detail → Order Form → Validation → WhatsApp → Customer Sends Message.

Tidak memerlukan akun.

## Jalur B — Pembelian Layanan Berbasis Akun

Homepage → Services → Product Detail → Select Package → Login/Register → Checkout → Payment → Dashboard → Manage Service.

Memerlukan akun.

## Jalur C — Pembelian Nomor OTP

Homepage → Astrify OTP → Select Number → Enter Name → Checkout → Payment → Number Allocation → OTP Tracking.

Tidak memerlukan akun.

---

# 11. TECHNICAL FLOW

Astrify menggunakan satu framework utama, yaitu Next.js.

## 11.1 Technology

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- Framer Motion.
- Prisma ORM.
- PostgreSQL.
- Zod.
- Auth.js atau secure session authentication.

## 11.2 Backend Processing

Semua proses backend dijalankan melalui Next.js:

- Route Handlers.
- Server Actions.
- Server Components.
- Server-side business logic.

Tidak menggunakan NestJS atau framework backend terpisah.

## 11.3 Payment Flow

Frontend → Next.js Backend → Payment Provider → Webhook → Payment Verification → Database Update → User Dashboard.

## 11.4 WhatsApp Flow

Frontend Form → Validation → Message Generator → WhatsApp Click to Chat.

## 11.5 OTP Flow

Frontend → Next.js Backend → Payment Provider → Verified Webhook → OTP Provider → Number Allocation → Secure Tracking.

## 11.6 Database Flow

Next.js Server Logic → Prisma → PostgreSQL.

Seluruh akses database dilakukan melalui server.

---

# 12. SYSTEM RULES

1. Public website tidak mewajibkan login.
2. Semua layanan dapat dieksplorasi secara publik.
3. Jasa profesional menggunakan formulir masing-masing.
4. Setiap jasa mempunyai template WhatsApp tersendiri.
5. Pembukaan WhatsApp tidak berarti pesan sudah terkirim.
6. Router mewajibkan login untuk penggunaan dan pengelolaan.
7. Bot mewajibkan login.
8. Payment mewajibkan login.
9. Cloud mewajibkan login.
10. OTP guest purchase tidak memerlukan akun.
11. OTP hanya meminta nama pada formulir pembelian.
12. Pembayaran harus diverifikasi oleh backend.
13. Semua pelanggan mempunyai satu akun terpusat.
14. Admin memiliki dashboard khusus.
15. Setiap pelanggan hanya boleh mengakses layanan dan transaksi miliknya.
16. Seluruh proses sensitif harus dijalankan di server.
17. Sistem harus mendukung penambahan layanan baru tanpa mengubah arsitektur fundamental.

---

# 13. DEVELOPMENT PRIORITY

Urutan pengembangan yang direkomendasikan:

### Phase 1 — Foundation
- Next.js setup.
- Database setup.
- Prisma.
- Design system.
- Global layout.

### Phase 2 — Public Website
- Homepage.
- Navbar.
- Services catalog.
- Service detail.
- Footer.
- Responsive design.

### Phase 3 — Professional Services
- Dynamic forms.
- Form validation.
- WhatsApp generator.
- Service configuration.

### Phase 4 — Authentication
- Register.
- Login.
- Session.
- Role management.

### Phase 5 — Customer Dashboard
- Dashboard overview.
- My Services.
- My Orders.
- Transactions.
- Profile.

### Phase 6 — Subscription Services
- Router.
- Bot.
- Payment.
- Cloud.

### Phase 7 — OTP Guest System
- OTP catalog.
- Guest checkout.
- Payment.
- Number allocation.
- Secure tracking.

### Phase 8 — Admin Dashboard
- Service management.
- Product management.
- Order management.
- Customer management.
- Transaction management.

### Phase 9 — Integration & Deployment
- External API integrations.
- Payment webhook.
- Testing.
- Security.
- Deployment.

---

# 14. FINAL CONCEPT

Astrify adalah satu platform yang menggabungkan berbagai layanan teknologi dalam satu ekosistem.

Pengunjung tidak perlu membuat akun hanya untuk melihat dan mempelajari layanan.

Untuk jasa profesional, pengguna cukup mengisi formulir dan melanjutkan konsultasi melalui WhatsApp.

Untuk layanan berbasis akun, pengguna harus login agar dapat melakukan pembelian, mengelola layanan, dan melihat statusnya.

Khusus pembelian nomor OTP kosong, pengguna dapat langsung membeli menggunakan nama tanpa registrasi dan tetap memperoleh akses pelacakan pesanan.

Administrator mengelola keseluruhan operasional melalui satu dashboard terpusat.

**ASTRIFY — EVERYTHING DIGITAL, ONE PLACE.**

END OF DOCUMENT.