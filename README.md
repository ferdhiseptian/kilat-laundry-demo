# Kilat Laundry

Demo landing page satu halaman untuk studio laundry kiloan dan satuan **Kilat Laundry** di Coblong, Bandung. Dibangun dengan Next.js (App Router + TypeScript) dan Tailwind CSS v4 tanpa backend atau database; penjadwalan kurir dan konsultasi diteruskan ke WhatsApp.

## Fitur Utama

- **Pusat konfigurasi tunggal** di [`src/config/site.ts`](src/config/site.ts): identitas usaha, palet warna teal/amber, langkah kerja, standar higienis, tarif paket, tambahan satuan, pilihan aroma, slot jemput, galeri studio, FAQ, dan lokasi.
- **Tipografi modern**: pasangan `Space Grotesk` untuk judul dan `Plus Jakarta Sans` untuk teks UI dengan `tabular-nums` pada tarif, berat cucian, dan jam operasional.
- **Status buka waktu nyata (WIB)**: `OpenStatusBadge` menghitung jadwal Senin-Jumat, Sabtu, dan Minggu di zona waktu `Asia/Jakarta` di sisi klien agar aman dari selisih hidrasi.
- **Kalkulator estimasi biaya & penjadwalan jemput**: pilih paket kiloan, atur berat dengan slider atau tombol +/- (dengan indikator progres gratis antar jemput), tambah item satuan (bed cover, selimut, jas, sepatu), pilih aroma dan slot jemput, lalu salin rincian atau kirim langsung ke WhatsApp.
- **Galeri foto asli & lightbox native `<dialog>`**: menampilkan foto studio beresolusi tinggi dengan navigasi antar foto, penutupan `Esc`, dan dukungan klik di luar dialog.
- **FAQ native `<details>`**: akordeon ringan tanpa library tambahan.
- **Salin alamat**: tombol satu klik pada bagian lokasi untuk menyalin alamat Jl. Melati No. 24, Coblong.

## Menjalankan Project

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run start    # jalankan hasil build
```

## Struktur Singkat

```text
public/images/           # Foto studio lokal (hero-laundry.jpg, galeri-1.jpg, galeri-2.jpg)
src/
  app/
    globals.css          # Token warna, dialog/backdrop, dan aturan akordeon FAQ
    layout.tsx           # Font Google, metadata, dan injeksi variabel tema
    page.tsx             # Susunan section & JSON-LD LocalBusiness
  components/
    Navbar.tsx           # Navigasi lengket + skip link aksesibilitas
    Hero.tsx             # Hero studio dengan foto utama berprioritas tinggi
    OpenStatusBadge.tsx  # Status buka/tutup real-time WIB sesuai hari
    ProcessSteps.tsx     # Alur kerja 4 langkah
    Advantages.tsx       # Standar higienis dan garansi studio
    Services.tsx         # Matriks 3 paket + kalkulator biaya & jadwal jemput
    Gallery.tsx          # Foto studio + native <dialog> lightbox
    Testimonials.tsx     # Strip ulasan pelanggan 3 kolom
    Faq.tsx              # Akordeon FAQ native <details>
    Location.tsx         # Alamat, tombol salin, jam buka, & peta Google Maps
    Footer.tsx           # Footer minimalis
    FloatingWhatsApp.tsx # Pintasan WhatsApp melayang
  config/
    site.ts              # Data bisnis & helper WhatsApp/Rupiah
```

## Demo bersama Kilat Laundry Coblong

Jl. Melati No. 24, Coblong, Bandung · 0822-1667-1437
Senin–Jumat 07.00–21.00 WIB · Sabtu 08.00–20.00 WIB · Minggu 09.00–17.00 WIB

Gunakan data simulasi dan perangkat dengan zona waktu WIB. Gunakan **Salin rincian** atau pratinjau saja. Jangan kirim pesan ke nomor contoh. Website dan OS tidak menyinkronkan pesanan.

1. Kalkulator website → Budi Santoso, Sukajadi, Senin pagi, Clean Linen, Express 3 kg × Rp12.000 = **Rp36.000**. Minimum gratis dalam 5 km adalah 3 kg Reguler, 2 kg Express dan 4 kg Lipat.
2. Admin mengonfirmasi jangkauan, jadwal, berat aktual dan pengambilan di outlet lewat WhatsApp. Di bawah minimum dalam radius, kasir menambahkan Biaya Antar Jemput Rp8.000 satu kali. Di luar radius, sepakati ongkos terpisah secara manual.
3. Di Pesanan → Pesanan Baru pilih Budi, masukkan Express 3 kg dan DP transfer Rp20.000. Salin aroma, slot dan cara pengambilan ke catatan. Simpan lalu buka detail → Cetak Nota. Gunakan nomor yang dihasilkan OS. Jika memakai pesanan contoh Budi berstatus Cuci, lanjutkan dari sana tanpa input ulang.
4. Perbarui Masuk → Cuci → Setrika / Finishing → Siap Ambil. Periksa draf Kirim WA, alamat dan sisa Rp16.000. Untuk simulasi, jangan kirim. Untuk pesanan contoh atau nomor dummy baru, OS hanya menampilkan pratinjau lokal. Untuk pelanggan biasa, tombol membuka chat tanpa lampiran nota otomatis.
5. Cocokkan nota, konfirmasi transfer sisa, Tandai Lunas, serahkan cucian lalu Tandai Diambil. Periksa riwayat dan laporan. Total pesanan Rp36.000, sisa Rp0.

Gunakan lingkungan demo kosong untuk data baru. Pengaturan Firestore `settings/outlet` mengungguli nilai bawaan. Muat Data Demo melewati ID yang sudah ada. Periksa profil dan katalog lama secara manual sebelum demo. Jangan menghapus transaksi lama untuk menyelaraskan tampilan.
