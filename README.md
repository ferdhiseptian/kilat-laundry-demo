# Kilat UMKM — Boilerplate Landing Page UMKM

Kerangka landing page satu halaman yang responsif, modern, dan siap pakai ulang untuk usaha UMKM. Dibangun dengan **Next.js (App Router + TypeScript)** dan **Tailwind CSS v4** — tanpa Firebase, tanpa login, tanpa database. Semua tombol aksi langsung mengarah ke WhatsApp.

Contoh isi bawaan: **Kilat Laundry** (usaha laundry kiloan di Bandung).

## ✨ Fitur

- **Satu pusat data** — seluruh konten bisnis, harga, palet warna, galeri, testimoni, dan lokasi diatur di [`src/config/site.ts`](src/config/site.ts).
- **7 section lengkap** — Navbar sticky, Hero, Keunggulan, Layanan & Harga, Galeri, Testimoni, Lokasi & Jam Buka, plus Footer dan tombol WhatsApp melayang.
- **Mobile-first** — nyaman dibuka dari HP, menu hamburger, target sentuh besar, dan tombol WA selalu terjangkau.
- **Tombol WhatsApp otomatis** — setiap paket membawa pesan pilihan paket masing-masing ke chat WhatsApp (`wa.me`).
- **Palet warna dinamis** — ganti kode hex di `site.ts`, seluruh halaman ikut berubah tanpa menyentuh komponen.
- **Animasi ringan tanpa library** — hover & scroll reveal memakai CSS biasa (scroll-driven animation + `prefers-reduced-motion`).
- **Placeholder galeri lokal** — gambar SVG rapi di `public/images/`, tanpa request ke layanan eksternal.
- **SEO dasar** — metadata, Open Graph, dan JSON-LD `LocalBusiness`.

## 🚀 Menjalankan Project

```bash
npm install
npm run dev      # buka http://localhost:3000
npm run build    # build produksi
npm run start    # jalankan hasil build
```

## 📁 Struktur Folder

```text
├─ public/
│  └─ images/                  # Placeholder galeri (ganti dengan foto asli klien)
├─ src/
│  ├─ app/
│  │  ├─ globals.css           # Tailwind, token warna, animasi CSS
│  │  ├─ icon.svg              # Favicon
│  │  ├─ layout.tsx            # Font, metadata, injeksi palet warna
│  │  └─ page.tsx              # Susunan 7 section halaman utama
│  ├─ components/
│  │  ├─ Navbar.tsx            # Navbar sticky + menu mobile
│  │  ├─ Hero.tsx              # Hero + CTA
│  │  ├─ HeroVisual.tsx        # Ilustrasi & kartu melayang hero
│  │  ├─ Advantages.tsx        # Keunggulan (grid 4 kolom)
│  │  ├─ Services.tsx          # Paket & harga + tombol WA
│  │  ├─ Gallery.tsx           # Galeri foto
│  │  ├─ Testimonials.tsx      # Testimoni pelanggan
│  │  ├─ Location.tsx          # Alamat, jam buka, embed Google Maps
│  │  ├─ Footer.tsx            # Footer
│  │  ├─ FloatingWhatsApp.tsx  # Tombol WA melayang
│  │  ├─ SectionHeading.tsx    # Judul section reusable
│  │  └─ WhatsAppIcon.tsx      # Ikon WhatsApp inline SVG
│  └─ config/
│     └─ site.ts               # ⭐ SEMUA DATA KLIEN DI SINI
└─ README.md
```

## 🛠️ Cara Mengganti Data Klien

Cukup buka **`src/config/site.ts`** dan ubah bagian-bagian berikut. Tidak perlu mengedit komponen.

### 1. Identitas & Nomor WhatsApp — `siteConfig.business`

```ts
business: {
  name: "Nama Usaha Klien",
  tagline: "Tagline singkat",
  description: "Deskripsi singkat usaha untuk SEO & footer.",
  whatsappNumber: "6281234567890", // wajib format 628xxx
  whatsappDisplay: "0812-3456-7890",
  city: "Bandung",
}
```

> **Penting:** `whatsappNumber` harus format `628xxx` tanpa `+`, spasi, atau tanda hubung. Helper `buildWhatsAppUrl()` otomatis mengubah awalan `0` menjadi `62` jika klien menulis `08xxx`.

### 2. Palet Warna — `siteConfig.theme`

```ts
theme: {
  brand:  { 50: "...", ..., 900: "..." }, // warna utama
  accent: { 50: "...", ..., 900: "..." }, // aksen (badge "Paling Laris", bintang)
  whatsapp: { base: "#25D366", hover: "#1DA851" },
}
```

Cukup ganti nilai hex pada skala `50–900`. Semua kelas `brand-*`, `accent-*`, dan `wa` di halaman otomatis mengikuti. Tips: ambil skala warna dari [uicolors.app](https://uicolors.app) atau palet Tailwind lalu tempel di sini.

### 3. Keunggulan — `siteConfig.advantages.items`

Berisi 4 item. Setiap item punya `icon` (komponen ikon [Lucide](https://lucide.dev/icons)), `title`, dan `description`. Kode yang sudah di-import di bagian atas file: `Clock`, `Flame`, `ShieldCheck`, `Shirt`, `Sparkles`, `Truck`, `WashingMachine`. Tambah import jika ingin ikon lain.

### 4. Layanan & Harga — `siteConfig.services.items`

Setiap paket berisi `name`, `price`, `unit`, `estimate`, `description`, `features[]`, `icon`, dan `whatsappMessage`. Tandai satu paket dengan `isPopular: true` (dan `popularLabel: "Paling Laris"`) untuk menampilkan kartu unggulan. Teks `whatsappMessage` akan otomatis terisi di chat WhatsApp ketika pengunjung menekan tombol paket.

### 5. Galeri — `siteConfig.gallery.items`

1. Siapkan foto klien (disarankan rasio 4:3, format `.webp`/`.jpg`, lebar ±1200px).
2. Simpan di `public/images/`, misalnya `public/images/galeri-1.jpg`.
3. Ubah `image: "/images/galeri-1.svg"` menjadi `image: "/images/galeri-1.jpg"`, lalu sesuaikan `title`, `category`, dan `alt`.
4. Placeholder SVG bawaan boleh dihapus jika tidak dipakai.

### 6. Testimoni — `siteConfig.testimonials.items`

Berisi 3 item: `name`, `role` (pekerjaan • area), `quote`, `rating` (1–5), dan `initials` untuk avatar inisial.

### 7. Lokasi & Google Maps — `siteConfig.location`

- `address` — alamat lengkap.
- `hours` — daftar hari dan jam buka.
- `googleMapsLink` — link tombol "Buka di Google Maps" (bisa dari tombol Share di Google Maps).
- `embedUrl` — URL peta untuk iframe. Cara ambil: buka [Google Maps](https://maps.google.com) → cari lokasi usaha → **Share** → **Embed a map** → salin nilai `src="..."` dari kode iframe ke `embedUrl`.

### 8. Navigasi, Hero, & Teks Section

- `nav` — label & anchor navbar/footer (`#beranda`, `#keunggulan`, `#layanan`, `#galeri`, `#testimoni`, `#lokasi`).
- `hero` — badge, headline, headlineAccent (teks gradasi), subheadline, label tombol, pesan WA utama, rating, dan statistik singkat.
- `advantages.eyebrow/title/subtitle`, `services.eyebrow/title/subtitle/note`, `gallery.*`, `testimonials.*`, `location.*` — judul dan subjudul tiap section.

## 💡 Catatan Pengembangan

- Tidak ada backend, form, Firebase, login, atau database. Semua interaksi konversi lewat link `wa.me`.
- Animasi scroll memakai CSS scroll-driven animation sebagai *progressive enhancement*: di browser lama konten tetap tampil normal, dan pengguna dengan `prefers-reduced-motion` tidak melihat animasi.
- Ikon memakai `lucide-react`; logo WhatsApp memakai inline SVG di `src/components/WhatsAppIcon.tsx`.
- Untuk deploy, cukup upload ke Vercel/Netlify atau hosting Node.js dengan perintah build `npm run build`.
