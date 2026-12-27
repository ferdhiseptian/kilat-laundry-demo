import type { CSSProperties } from "react";
import {
  Clock,
  Flame,
  ShieldCheck,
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

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
};

export type HygieneStandard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ServicePackage = {
  id: string;
  name: string;
  priceValue: number;
  unit: string;
  estimate: string;
  minFreePickupKg: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  popularLabel?: string;
  whatsappMessage: string;
};

export type SatuanAddon = {
  id: string;
  name: string;
  priceValue: number;
  unit: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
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

export type FaqItem = {
  question: string;
  answer: string;
};

export type OpeningHour = {
  day: string;
  time: string;
};

type CssVariables = CSSProperties & Record<`--${string}`, string>;

/* ========================================================================== */
/*  KONFIGURASI UTAMA                                                         */
/* ========================================================================== */

export const siteConfig = {
  business: {
    name: "Kilat Laundry",
    tagline: "Cuci Higienis & Antar Jemput Coblong",
    description:
      "Studio laundry kiloan dan satuan di Coblong, Bandung. Sistem satu mesin satu pelanggan, penimbangan digital di depan rumah, layanan express 24 jam, dan garansi cuci ulang.",
    whatsappNumber: "6282216671437",
    whatsappDisplay: "0822-1667-1437",
    city: "Bandung",
  },

  theme: {
    brand: {
      50: "#F0FDFA",
      100: "#CCFBF1",
      200: "#99F6E4",
      300: "#5EEAD4",
      400: "#2DD4BF",
      500: "#14B8A6",
      600: "#0F766E",
      700: "#0D5E58",
      800: "#114A46",
      900: "#0B3331",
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
      base: "#1F9D55",
      hover: "#178044",
    },
  },

  nav: [
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Paket & Kalkulator", href: "#layanan" },
    { label: "Galeri", href: "#galeri" },
    { label: "FAQ", href: "#faq" },
    { label: "Lokasi", href: "#lokasi" },
  ] satisfies NavItem[],

  hero: {
    cityLabel: "Coblong, Bandung",
    headline: "Cucian bersih, terlipat rapi, diantar tepat waktu",
    subheadline:
      "Kami mencuci pakaian Anda terpisah dengan sistem satu mesin satu pelanggan. Kurir kami menimbang langsung di lokasi untuk area Dago, Dipatiukur, Sukajadi, dan Ciumbuleuit.",
    primaryCta: "Hitung & Jadwalkan Jemput",
    secondaryCta: "Chat WhatsApp",
    whatsappMessage:
      "Halo Kilat Laundry, saya ingin menjadwalkan penjemputan cucian di area Coblong/Bandung.",
    factLine:
      "1 mesin 1 pelanggan · Timbang digital di lokasi · Garansi cuci ulang 1x24 jam",
    image: "/images/hero-laundry.jpg",
    imageAlt:
      "Tumpukan handuk katun putih dan pakaian linen bersih yang terlipat rapi di meja kayu terang studio Kilat Laundry",
    imageCaption: "Hasil lipatan studio · Siap masuk kemasan breathable",
  },

  process: {
    eyebrow: "Cara Kerja",
    title: "Empat langkah tanpa keluar rumah",
    subtitle:
      "Jadwalkan lewat WhatsApp atau kalkulator biaya di bawah, lalu konfirmasi jadwal dengan admin. Pilih antar kembali atau ambil sendiri di outlet.",
    steps: [
      {
        step: 1,
        title: "Jadwalkan jemput",
        description:
          "Pilih slot pagi, siang, atau sore melalui WhatsApp. Kurir konfirmasi 15 menit sebelum tiba.",
      },
      {
        step: 2,
        title: "Timbang transparan",
        description:
          "Cucian ditimbang dengan timbangan digital di hadapan Anda dan kasir mencatat pesanan dan dapat mengirim rincian nota lewat WhatsApp.",
      },
      {
        step: 3,
        title: "Cuci terpisah",
        description:
          "Pakaian diproses satu mesin untuk satu pelanggan memakai deterjen rendah residu dan setrika uap.",
      },
      {
        step: 4,
        title: "Antar rapi & wangi",
        description:
          "Pakaian dikemas rapi dengan pelindung debu dan diantar kembali atau diambil di outlet sesuai kesepakatan.",
      },
    ] satisfies ProcessStep[],
  },

  advantages: {
    eyebrow: "Standar Studio",
    title: "Standar higienis dan garansi layanan",
    subtitle:
      "Setiap order diperlakukan dengan prosedur pencucian terukur agar warna awet dan kain tidak cepat melar.",
    items: [
      {
        icon: WashingMachine,
        title: "Satu mesin satu pelanggan",
        description:
          "Kami tidak mencampur pakaian antar pelanggan. Setiap order mendapat siklus cuci dan bilas tersendiri.",
      },
      {
        icon: Truck,
        title: "Antar jemput gratis radius 5 km",
        description:
          "Gratis untuk minimum 3 kg Reguler, 2 kg Express, atau 4 kg Cuci Kering Lipat di area Coblong, Dago, dan Sukajadi.",
      },
      {
        icon: Clock,
        title: "Tersedia Express 24 jam",
        description:
          "Cucian yang masuk sebelum pukul 10.00 WIB dapat selesai pada keesokan paginya dengan kualitas lipat yang sama.",
      },
      {
        icon: ShieldCheck,
        title: "Garansi cuci ulang 1x24 jam",
        description:
          "Jika ada noda tertinggal atau aroma kurang sesuai, laporkan dalam 24 jam setelah diterima untuk dicuci ulang gratis.",
      },
    ] satisfies HygieneStandard[],
  },

  services: {
    eyebrow: "Paket & Kalkulator",
    title: "Pilih paket dan hitung estimasi biaya",
    subtitle:
      "Bandingkan tarif kiloan di atas, lalu gunakan kalkulator di bawah untuk melihat total biaya dan mengirim jadwal jemput ke WhatsApp.",
    note: "Setrika Saja Rp5.000/kg tersedia melalui WhatsApp. Tarif kiloan berlaku untuk pakaian harian. Untuk jaket kulit, jas wol, atau karpet tebal, kurir akan mengonfirmasi harga satuan saat penjemputan.",
    items: [
      {
        id: "reguler",
        name: "Cuci Komplit Reguler",
        priceValue: 7000,
        unit: "/ kg",
        estimate: "2 - 3 hari",
        minFreePickupKg: 3,
        description: "Untuk cucian harian keluarga dan anak kost.",
        features: [
          "Cuci, keringkan, setrika uap, dan lipat rapi",
          "Deterjen hypoallergenic lembut di kulit",
          "Gratis antar jemput min. 3 kg (radius 5 km)",
        ],
        whatsappMessage:
          "Halo Kilat Laundry, saya ingin pesan paket Cuci Komplit Reguler (Rp 7.000/kg). Mohon info slot jemput hari ini.",
      },
      {
        id: "express",
        name: "Cuci Komplit Express",
        priceValue: 12000,
        unit: "/ kg",
        estimate: "24 jam",
        minFreePickupKg: 2,
        description: "Prioritas antrean saat pakaian dibutuhkan cepat.",
        features: [
          "Semua proses paket Reguler",
          "Prioritas mesin, selesai dalam 24 jam",
          "Update status cuci dan kirim via WhatsApp",
          "Gratis antar jemput min. 2 kg (radius 5 km)",
        ],
        isPopular: true,
        popularLabel: "Paling banyak dipilih",
        whatsappMessage:
          "Halo Kilat Laundry, saya ingin pesan paket Cuci Komplit Express 24 Jam (Rp 12.000/kg). Mohon jadwal jemput terdekat.",
      },
      {
        id: "cuci-lipat",
        name: "Cuci Kering Lipat",
        priceValue: 5500,
        unit: "/ kg",
        estimate: "2 hari",
        minFreePickupKg: 4,
        description: "Tanpa setrika, hemat untuk kaus santai dan sprei tipis.",
        features: [
          "Cuci terpisah dan pengeringan penuh",
          "Dilipat rapi berdasarkan jenis pakaian",
          "Gratis antar jemput min. 4 kg (radius 5 km)",
        ],
        whatsappMessage:
          "Halo Kilat Laundry, saya ingin pesan paket Cuci Kering Lipat (Rp 5.500/kg). Mohon jadwal penjemputan.",
      },
    ] satisfies ServicePackage[],
    satuanAddons: [
      { id: "bed-cover", name: "Bed Cover Besar", priceValue: 25000, unit: "pcs" },
      { id: "selimut", name: "Selimut / Sprei Set", priceValue: 15000, unit: "set" },
      { id: "jas", name: "Jas / Blazer", priceValue: 22000, unit: "pcs" },
      { id: "sepatu", name: "Sepatu Kanvas", priceValue: 30000, unit: "pasang" },
    ] satisfies SatuanAddon[],
    fragranceOptions: [
      "Sakura Fresh",
      "Clean Linen",
      "Tanpa Parfum (Bayi/Sensitif)",
    ],
    pickupSlots: [
      "Pagi (08.00 - 11.00)",
      "Siang (13.00 - 16.00)",
      "Sore (16.00 - 19.00)",
    ],
    sundayPickupSlots: [
      "Pagi (09.00 - 11.00)",
      "Siang (13.00 - 16.00)",
      "Sore (16.00 - 17.00)",
    ],
    pickupFeeUnderMin: 8000,
  },

  gallery: {
    eyebrow: "Galeri Studio",
    title: "Peralatan bersih dan hasil finishing rapi",
    subtitle:
      "Klik foto untuk memperbesar dan meninjau detail studio kami.",
    items: [
      {
        id: "galeri-1",
        title: "Mesin Front-Loading Terpisah",
        caption:
          "Deretan mesin stainless steel yang dibersihkan rutin agar pakaian bebas bau apek.",
        image: "/images/galeri-1.jpg",
        alt: "Deretan mesin cuci front-loading stainless steel di studio Kilat Laundry bernuansa putih dan kayu oak",
      },
      {
        id: "galeri-2",
        title: "Setrika Uap Lembut di Kain",
        caption:
          "Finishing uap menjaga kerah kemeja dan serat linen tetap halus tanpa bekas gosong.",
        image: "/images/galeri-2.jpg",
        alt: "Proses setrika uap pada kemeja linen putih bersih di gantungan kayu dengan cahaya jendela alami",
      },
      {
        id: "galeri-3",
        title: "Lipatan Bersih Siap Kemas",
        caption:
          "Setiap tumpukan handuk dan pakaian harian dipisahkan sesuai warna sebelum dibungkus.",
        image: "/images/hero-laundry.jpg",
        alt: "Tumpukan handuk katun putih dan pakaian linen bersih yang terlipat rapi di meja kayu terang",
      },
    ] satisfies GalleryItem[],
  },

  testimonials: {
    eyebrow: "Ulasan Pelanggan",
    title: "Pengalaman pelanggan di sekitar Bandung",
    subtitle: "Catatan singkat dari pelanggan rumah tangga, pekerja, dan pemilik usaha.",
    items: [
      {
        name: "Anisa Rahma",
        role: "Ibu Rumah Tangga · Coblong",
        quote:
          "Saya pilih opsi tanpa parfum untuk baju anak. Hasilnya bersih, tidak meninggalkan bau detergen menyengat, dan kurir selalu kirim pesan sebelum datang.",
        rating: 5,
        initials: "AR",
      },
      {
        name: "Budi Santoso",
        role: "Karyawan Swasta · Sukajadi",
        quote:
          "Kemeja kerja disetrika uap dengan rapi tanpa garis mengilap. Penimbangan dilakukan langsung di depan pagar jadi tidak pernah ragu soal berat.",
        rating: 5,
        initials: "BS",
      },
      {
        name: "Dewi Lestari",
        role: "Pemilik Kafe · Dago",
        quote:
          "Sering kirim taplak meja dan apron kafe pakai paket express. Jam 9 pagi dijemput, besok pagi sudah kembali terbungkus rapi.",
        rating: 5,
        initials: "DL",
      },
    ] satisfies Testimonial[],
  },

  faq: {
    eyebrow: "Tanya Jawab",
    title: "Pertanyaan yang sering diajukan",
    subtitle: "Hal teknis seputar penjemputan, perawatan kain, dan pembayaran.",
    items: [
      {
        question: "Apakah pakaian saya dicampur dengan pelanggan lain?",
        answer:
          "Tidak. Kami menerapkan sistem satu mesin untuk satu pelanggan. Pakaian putih dan pakaian warna mudah luntur juga dapat dipisahkan dengan catatan saat pemesanan.",
      },
      {
        question: "Bagaimana sistem pembayaran laundry antar jemput?",
        answer:
          "Bayar setelah ditimbang atau berikan DP dan lunasi saat pengantaran atau pengambilan di outlet. Kami menerima transfer bank, QRIS, dan uang tunai.",
      },
      {
        question: "Area mana saja yang gratis ongkos antar jemput?",
        answer:
          "Radius 5 km dari Jl. Melati Coblong meliputi Dago, Dipatiukur, Sukajadi, Ciumbuleuit, dan Sekeloa gratis antar jemput selama berat memenuhi minimum paket.",
      },
      {
        question: "Bagaimana cara mengajukan garansi cuci ulang?",
        answer:
          "Cukup kirim foto bagian pakaian yang kurang bersih ke WhatsApp kami maksimal 1x24 jam setelah cucian diterima. Kurir akan menjemput dan mengantar ulang tanpa biaya.",
      },
      {
        question: "Apakah aman untuk pakaian bayi atau kulit sensitif?",
        answer:
          "Aman. Pilih opsi Tanpa Parfum (Bayi/Sensitif) pada kalkulator atau tulis di catatan WhatsApp agar kami gunakan deterjen cair hypoallergenic tanpa pewangi tambahan.",
      },
    ] satisfies FaqItem[],
  },

  location: {
    eyebrow: "Lokasi & Jam Buka",
    title: "Mampir ke outlet atau jadwalkan kurir",
    subtitle:
      "Buka setiap hari di kawasan Coblong, Bandung. Anda juga bisa menyerahkan cucian langsung di meja resepsionis.",
    address:
      "Jl. Melati No. 24, Coblong, Bandung",
    schedule: {
      weekday: { open: 7, close: 21 },
      saturday: { open: 8, close: 20 },
      sunday: { open: 9, close: 17 },
    },
    hours: [
      { day: "Senin - Jumat", time: "07.00 - 21.00 WIB" },
      { day: "Sabtu", time: "08.00 - 20.00 WIB" },
      { day: "Minggu", time: "09.00 - 17.00 WIB" },
    ] satisfies OpeningHour[],
    whatsappNote:
      "Perlu cek apakah alamat Anda masuk radius gratis antar jemput? Kirim share location ke WhatsApp kami.",
    whatsappMessage:
      "Halo Kilat Laundry, saya ingin mengecek jangkauan antar jemput untuk alamat saya di Bandung.",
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

export function buildWhatsAppUrl(message?: string): string {
  let number = siteConfig.business.whatsappNumber.replace(/\D/g, "");
  if (number.startsWith("0")) {
    number = `62${number.slice(1)}`;
  }

  const baseUrl = `https://wa.me/${number}`;
  if (!message) return baseUrl;

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(value: number): string {
  const formatted = Math.max(0, Math.round(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp ${formatted}`;
}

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

export { Flame, Sparkles };
