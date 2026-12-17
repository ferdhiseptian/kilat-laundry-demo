import type { CSSProperties } from "react";
import {
  Clock,
  Flame,
  ShieldCheck,
  Shirt,
  Sparkles,
  Truck,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";

/* ========================================================================== */
/*  TYPES                                                                     */
/* ========================================================================== */

export type ColorScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type Advantage = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ServicePackage = {
  id: string;
  icon: LucideIcon;
  name: string;
  price: string;
  unit: string;
  estimate: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  popularLabel?: string;
  /** Teks yang otomatis terisi di chat WhatsApp saat tombol paket diklik. */
  whatsappMessage: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  /** Path gambar di folder public, contoh: "/images/galeri-1.svg" */
  image: string;
  alt: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  initials: string;
};

export type OpeningHour = {
  day: string;
  time: string;
};

type CssVariables = CSSProperties & Record<`--${string}`, string>;

/* ========================================================================== */
/*  KONFIGURASI UTAMA — GANTI DATA DI SINI UNTUK SETIAP KLIEN                 */
/* ========================================================================== */

export const siteConfig = {
  /* ---------------------------------------------------------------------- */
  /* 1. Identitas bisnis                                                    */
  /* ---------------------------------------------------------------------- */
  business: {
    name: "Kilat Laundry",
    tagline: "Bersih, Wangi, Selesai Sehari",
    description:
      "Jasa laundry kiloan & satuan di Bandung dengan layanan express 24 jam, gratis antar-jemput, dan garansi cuci ulang.",
    /** Format wajib: 628xxx (tanpa +, tanpa spasi, tanpa tanda hubung). */
    whatsappNumber: "6281234567890",
    /** Tampilan nomor untuk ditampilkan di halaman. */
    whatsappDisplay: "0812-3456-7890",
    city: "Bandung",
  },

  /* ---------------------------------------------------------------------- */
  /* 2. Palet warna utama                                                   */
  /*    Ganti kode hex di bawah ini untuk mengubah warna seluruh halaman.   */
  /*    brand  = warna utama (tombol, judul, latar lembut, gradasi)         */
  /*    accent = warna aksen (label "Paling Laris", bintang, highlight)     */
  /* ---------------------------------------------------------------------- */
  theme: {
    brand: {
      50: "#EEF7FF",
      100: "#D9ECFF",
      200: "#BCDEFF",
      300: "#8EC8FF",
      400: "#59A9FF",
      500: "#3188F7",
      600: "#1B6BE4",
      700: "#1755C1",
      800: "#19479C",
      900: "#1A3E7A",
    } satisfies ColorScale,
    accent: {
      50: "#FFFBEB",
      100: "#FEF3C7",
      200: "#FDE68A",
      300: "#FCD34D",
      400: "#FBBF24",
      500: "#F59E0B",
      600: "#D97706",
      700: "#B45309",
      800: "#92400E",
      900: "#78350F",
    } satisfies ColorScale,
    whatsapp: {
      base: "#25D366",
      hover: "#1DA851",
    },
  },

  /* ---------------------------------------------------------------------- */
  /* 3. Navigasi navbar & footer                                            */
  /* ---------------------------------------------------------------------- */
  nav: [
    { label: "Beranda", href: "#beranda" },
    { label: "Keunggulan", href: "#keunggulan" },
    { label: "Layanan & Harga", href: "#layanan" },
    { label: "Galeri", href: "#galeri" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Lokasi", href: "#lokasi" },
  ] satisfies NavItem[],

  /* ---------------------------------------------------------------------- */
  /* 4. Hero section                                                        */
  /* ---------------------------------------------------------------------- */
  hero: {
    badge: "Laundry kiloan & satuan • Antar jemput gratis area kota",
    headline: "Cucian Bersih, Wangi, dan",
    headlineAccent: "Selesai Sehari.",
    subheadline:
      "Serahkan tumpukan cucian Anda ke Kilat Laundry. Kami cuci, keringkan, setrika, dan lipat rapi — tinggal terima beres tanpa keluar rumah.",
    primaryCta: "Pesan via WhatsApp",
    secondaryCta: "Lihat Harga",
    whatsappMessage:
      "Halo Kilat Laundry, saya mau pesan layanan laundry. Boleh dibantu cek paket dan estimasi harganya?",
    ratingValue: "4.9/5",
    trustText: "Dipercaya 500+ pelanggan di Bandung",
    quickStats: [
      { value: "24 Jam", label: "Layanan express" },
      { value: "Gratis", label: "Antar jemput min. 3 kg" },
      { value: "100%", label: "Garansi cuci ulang" },
    ],
  },

  /* ---------------------------------------------------------------------- */
  /* 5. Keunggulan usaha (4 item, ikon Lucide)                              */
  /*    Daftar ikon Lucide lain: https://lucide.dev/icons                   */
  /* ---------------------------------------------------------------------- */
  advantages: {
    eyebrow: "Keunggulan",
    title: "Kenapa Pilih Kilat Laundry?",
    subtitle:
      "Bukan sekadar bersih — kami pastikan cucian Anda wangi tahan lama, rapi, dan kembali tepat waktu.",
    items: [
      {
        icon: Clock,
        title: "Selesai Tepat Waktu",
        description:
          "Pilih layanan Reguler (2–3 hari) atau Express yang selesai dalam 24 jam tanpa mengurangi kualitas.",
      },
      {
        icon: Sparkles,
        title: "Bersih & Wangi Tahan Lama",
        description:
          "Deterjen ramah lingkungan dan pewangi premium pilihan yang lembut di kain serta tahan hingga berhari-hari.",
      },
      {
        icon: Truck,
        title: "Antar Jemput Gratis",
        description:
          "Cukup chat WhatsApp, kurir kami menjemput dan mengantar kembali cucian Anda — gratis min. 3 kg area kota.",
      },
      {
        icon: ShieldCheck,
        title: "Garansi Cuci Ulang",
        description:
          "Hasil belum sesuai harapan? Laporkan dalam 1×24 jam dan kami cuci ulang gratis tanpa biaya tambahan.",
      },
    ] satisfies Advantage[],
  },

  /* ---------------------------------------------------------------------- */
  /* 6. Layanan & harga                                                     */
  /*    Tandai satu paket dengan isPopular: true untuk label "Paling Laris" */
  /* ---------------------------------------------------------------------- */
  services: {
    eyebrow: "Layanan & Harga",
    title: "Pilih Paket Laundry Favoritmu",
    subtitle:
      "Harga jujur tanpa biaya tersembunyi. Klik tombol pesan dan chat WhatsApp otomatis terisi dengan pilihan paket Anda.",
    note: "Harga per kilogram berlaku untuk cucian harian. Konsultasi gratis untuk cucian khusus seperti bed cover, karpet, atau gorden.",
    items: [
      {
        id: "reguler",
        icon: WashingMachine,
        name: "Cuci Komplit Reguler",
        price: "Rp 7.000",
        unit: "/ kg",
        estimate: "Estimasi 2–3 hari",
        description: "Pilihan hemat untuk cucian harian keluarga.",
        features: [
          "Cuci, keringkan, setrika & lipat rapi",
          "Deterjen hypoallergenic & pewangi premium",
          "Gratis antar-jemput min. 3 kg (radius 5 km)",
        ],
        isPopular: false,
        whatsappMessage:
          "Halo Kilat Laundry, saya mau pesan paket *Cuci Komplit Reguler* (Rp 7.000/kg). Boleh info estimasi dan jadwal antar-jemputnya?",
      },
      {
        id: "express",
        icon: Flame,
        name: "Cuci Komplit Express",
        price: "Rp 12.000",
        unit: "/ kg",
        estimate: "Estimasi 24 jam",
        description: "Butuh cepat untuk acara atau kerjaan besok? Ini jawabannya.",
        features: [
          "Semua layanan paket Reguler",
          "Prioritas antrean — selesai dalam 24 jam",
          "Update status cucian via WhatsApp",
          "Gratis antar-jemput min. 2 kg",
        ],
        isPopular: true,
        popularLabel: "Paling Laris",
        whatsappMessage:
          "Halo Kilat Laundry, saya mau pesan paket *Cuci Komplit Express* (Rp 12.000/kg — Paling Laris) yang selesai 24 jam. Boleh dibantu prosesnya?",
      },
      {
        id: "satuan",
        icon: Shirt,
        name: "Cuci Satuan & Item Besar",
        price: "Rp 15.000",
        unit: "/ pcs",
        estimate: "Estimasi 2–4 hari",
        description: "Perawatan khusus untuk item besar dan bahan sensitif.",
        features: [
          "Bed cover, selimut, karpet & gorden",
          "Cuci satuan: kemeja, jas, dress, jaket",
          "Pewangi eksklusif & packing plastik rapi",
          "Konsultasi jenis bahan gratis via WA",
        ],
        isPopular: false,
        whatsappMessage:
          "Halo Kilat Laundry, saya mau tanya & pesan layanan *Cuci Satuan & Item Besar* (mulai Rp 15.000/pcs). Barangnya: [tulis jenis barang].",
      },
    ] satisfies ServicePackage[],
  },

  /* ---------------------------------------------------------------------- */
  /* 7. Galeri foto / portofolio                                            */
  /*    Ganti file di public/images/ atau ubah path pada properti image.    */
  /* ---------------------------------------------------------------------- */
  gallery: {
    eyebrow: "Galeri",
    title: "Galeri & Hasil Kerja Kami",
    subtitle:
      "Intip suasana outlet dan hasil cucian yang rapi sebelum diantar kembali ke pelanggan.",
    items: [
      {
        id: "galeri-1",
        title: "Lipatan Rapi Siap Antar",
        category: "Hasil Cucian",
        image: "/images/galeri-1.svg",
        alt: "Tumpukan pakaian bersih yang terlipat rapi",
      },
      {
        id: "galeri-2",
        title: "Outlet Bersih & Higienis",
        category: "Suasana Outlet",
        image: "/images/galeri-2.svg",
        alt: "Suasana outlet laundry yang bersih dan nyaman",
      },
      {
        id: "galeri-3",
        title: "Mesin Cuci Modern",
        category: "Peralatan",
        image: "/images/galeri-3.svg",
        alt: "Mesin cuci front loading modern milik Kilat Laundry",
      },
      {
        id: "galeri-4",
        title: "Setrika Uap Premium",
        category: "Proses",
        image: "/images/galeri-4.svg",
        alt: "Proses setrika uap premium agar pakaian licin dan wangi",
      },
      {
        id: "galeri-5",
        title: "Packing Wangi Tahan Lama",
        category: "Finishing",
        image: "/images/galeri-5.svg",
        alt: "Packing pakaian bersih dengan pewangi tahan lama",
      },
      {
        id: "galeri-6",
        title: "Antar Jemput Gratis",
        category: "Layanan",
        image: "/images/galeri-6.svg",
        alt: "Kurir Kilat Laundry mengantar pesanan pelanggan",
      },
    ] satisfies GalleryItem[],
  },

  /* ---------------------------------------------------------------------- */
  /* 8. Testimoni pelanggan (3 item)                                        */
  /* ---------------------------------------------------------------------- */
  testimonials: {
    eyebrow: "Testimoni",
    title: "Kata Pelanggan Kami",
    subtitle: "Kepuasan pelanggan adalah prioritas kami — dan ini kata mereka.",
    items: [
      {
        name: "Anisa Rahma",
        role: "Ibu Rumah Tangga • Coblong",
        quote:
          "Hasil cucian selalu wangi banget dan lipatannya rapi. Pakai paket express, pagi kirim sore udah balik. Antar jemputnya juga on time!",
        rating: 5,
        initials: "AR",
      },
      {
        name: "Budi Santoso",
        role: "Karyawan Swasta • Sukajadi",
        quote:
          "Awalnya coba-coba paket reguler, ternyata bersih dan nggak bau apek. Sekarang jadi langganan mingguan sekeluarga. Harganya masuk akal.",
        rating: 5,
        initials: "BS",
      },
      {
        name: "Dewi Lestari",
        role: "Pemilik Kafe • Dago",
        quote:
          "Bed cover dan gorden kafe dicuci di sini, hasilnya seperti baru. Timnya ramah, komunikatif via WhatsApp, dan selalu tepat jadwal.",
        rating: 5,
        initials: "DL",
      },
    ] satisfies Testimonial[],
  },

  /* ---------------------------------------------------------------------- */
  /* 9. Lokasi, jam buka, dan Google Maps                                   */
  /*    embedUrl didapat dari Google Maps > Share > Embed a map > salin src  */
  /* ---------------------------------------------------------------------- */
  location: {
    eyebrow: "Lokasi & Jam Buka",
    title: "Mudah Ditemukan, Antar Jemput Gratis",
    subtitle:
      "Mampir langsung ke outlet kami atau minta dijemput — kami siap melayani setiap hari.",
    address:
      "Jl. Melati No. 24, Kel. Sukamaju, Kec. Coblong, Kota Bandung, Jawa Barat 40132",
    hours: [
      { day: "Senin – Jumat", time: "07.00 – 21.00" },
      { day: "Sabtu", time: "08.00 – 20.00" },
      { day: "Minggu", time: "09.00 – 17.00" },
    ] satisfies OpeningHour[],
    whatsappNote:
      "Ada pertanyaan soal lokasi atau antar jemput? Chat kami langsung, dibalas cepat setiap hari.",
    whatsappMessage:
      "Halo Kilat Laundry, saya mau tanya lokasi outlet dan jadwal antar-jemput.",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=Jl.%20Melati%20No.%2024%2C%20Coblong%2C%20Bandung",
    embedUrl:
      "https://maps.google.com/maps?q=Jl.%20Melati%20No.%2024%2C%20Coblong%2C%20Bandung&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
};

export type SiteConfig = typeof siteConfig;

/* ========================================================================== */
/*  HELPERS                                                                   */
/* ========================================================================== */

/**
 * Membuat link WhatsApp (wa.me) lengkap dengan pesan otomatis.
 * Nomor dinormalisasi: hanya angka, dan awalan 0 diubah menjadi 62.
 */
export function buildWhatsAppUrl(message?: string): string {
  let number = siteConfig.business.whatsappNumber.replace(/\D/g, "");
  if (number.startsWith("0")) {
    number = `62${number.slice(1)}`;
  }

  const baseUrl = `https://wa.me/${number}`;
  if (!message) return baseUrl;

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Mengubah palet warna di `siteConfig.theme` menjadi CSS custom properties
 * yang dipasang di elemen <html>. Variabel ini dipakai oleh kelas Tailwind
 * `brand-*`, `accent-*`, dan `wa` (lihat src/app/globals.css).
 */
export function getThemeCssVariables(): CssVariables {
  const vars: Record<string, string> = {
    "--wa": siteConfig.theme.whatsapp.base,
    "--wa-hover": siteConfig.theme.whatsapp.hover,
  };

  (Object.entries(siteConfig.theme.brand) as [string, string][]).forEach(
    ([shade, hex]) => {
      vars[`--brand-${shade}`] = hex;
    },
  );

  (Object.entries(siteConfig.theme.accent) as [string, string][]).forEach(
    ([shade, hex]) => {
      vars[`--accent-${shade}`] = hex;
    },
  );

  return vars as unknown as CssVariables;
}
