import { Clock, Sparkles, Star } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative isolate mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
      {/* Glow lembut di belakang kartu */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2.75rem] bg-linear-to-tr from-brand-200/70 via-accent-100/60 to-brand-100/70 blur-2xl"
      />

      {/* Kartu visual utama */}
      <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-brand-500 via-brand-600 to-brand-800 p-5 shadow-2xl shadow-brand-700/25 sm:p-7">
        {/* Ornamen lingkaran dekoratif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/10"
        />

        <span className="absolute right-4 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold text-white ring-1 ring-white/25 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-accent-200" aria-hidden="true" />
          Bersih &amp; Wangi
        </span>

        <div className="relative flex items-center justify-center pt-6 sm:pt-4">
          <svg
            viewBox="0 0 400 360"
            className="h-auto w-full drop-shadow-xl"
            role="img"
            aria-label="Ilustrasi mesin cuci Kilat Laundry dengan pakaian bersih, wangi, dan terlipat rapi"
          >
            <defs>
              <linearGradient id="hero-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="hero-body" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E2ECFF" />
              </linearGradient>
              <linearGradient id="hero-basket" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FCD34D" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <clipPath id="hero-door-clip">
                <circle cx="196" cy="196" r="45" />
              </clipPath>
            </defs>

            {/* Gelembung & kilau */}
            <circle cx="48" cy="70" r="12" fill="#FFFFFF" opacity="0.16" />
            <circle cx="368" cy="56" r="7" fill="#FFFFFF" opacity="0.25" />
            <circle cx="356" cy="242" r="10" fill="#FFFFFF" opacity="0.14" />
            <circle cx="56" cy="176" r="5" fill="#FFFFFF" opacity="0.25" />
            <circle cx="352" cy="150" r="4" fill="#FFFFFF" opacity="0.35" />
            <path
              d="M338 100 l4.5 11 11 4.5 -11 4.5 -4.5 11 -4.5 -11 -11 -4.5 11 -4.5 z"
              fill="#FDE68A"
            />
            <path
              d="M74 220 l3.5 8 8 3.5 -8 3.5 -3.5 8 -3.5 -8 -8 -3.5 8 -3.5 z"
              fill="#FDE68A"
              opacity="0.9"
            />

            {/* Bayangan lantai */}
            <ellipse cx="200" cy="318" rx="178" ry="20" fill="#0B2D6B" opacity="0.35" />

            {/* Tumpukan pakaian terlipat (kiri) */}
            <g>
              <rect x="18" y="282" width="92" height="34" rx="12" fill="#FDE68A" />
              <rect x="28" y="252" width="74" height="34" rx="12" fill="#FFFFFF" />
              <rect x="16" y="222" width="96" height="34" rx="12" fill="#BAE6FD" />
              <path d="M 38 239 H 82" stroke="#7DD3FC" strokeWidth="5" strokeLinecap="round" />
              <path d="M 44 269 H 86" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
              <path
                d="M 38 299 H 90"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.55"
              />
            </g>

            {/* Mesin cuci (tengah) */}
            <g>
              <rect x="128" y="290" width="26" height="10" rx="5" fill="#CBD5E1" />
              <rect x="238" y="290" width="26" height="10" rx="5" fill="#CBD5E1" />
              <rect x="108" y="64" width="176" height="236" rx="28" fill="url(#hero-body)" />
              <rect
                x="108"
                y="64"
                width="176"
                height="236"
                rx="28"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                opacity="0.7"
              />
              {/* Panel kontrol */}
              <rect x="126" y="82" width="140" height="30" rx="10" fill="#DBEAFE" />
              <rect x="138" y="94" width="42" height="6" rx="3" fill="#93C5FD" />
              <circle cx="226" cy="97" r="8" fill="#3B82F6" />
              <circle cx="226" cy="97" r="3" fill="#E0F2FE" />
              <circle cx="246" cy="97" r="4" fill="#22C55E" />
              {/* Pintu */}
              <circle cx="196" cy="196" r="64" fill="#DBEAFE" />
              <circle cx="196" cy="196" r="55" fill="#EFF6FF" />
              <circle cx="196" cy="196" r="45" fill="url(#hero-glass)" />
              <g clipPath="url(#hero-door-clip)">
                <path
                  d="M 140 212 Q 165 194 190 212 T 240 212 T 290 212 V 260 H 140 Z"
                  fill="#38BDF8"
                  opacity="0.8"
                />
                <path
                  d="M 140 226 Q 165 208 190 226 T 240 226 T 290 226 V 270 H 140 Z"
                  fill="#0EA5E9"
                  opacity="0.75"
                />
                <circle cx="176" cy="184" r="9" fill="#FFFFFF" opacity="0.55" />
                <circle cx="213" cy="170" r="5" fill="#FFFFFF" opacity="0.7" />
                <circle cx="222" cy="198" r="7" fill="#FFFFFF" opacity="0.45" />
                <circle cx="164" cy="228" r="12" fill="#FFFFFF" opacity="0.75" />
                <circle cx="204" cy="232" r="8" fill="#FFFFFF" opacity="0.65" />
                <circle cx="236" cy="222" r="5" fill="#FFFFFF" opacity="0.7" />
              </g>
              <path
                d="M 168 176 A 42 42 0 0 1 208 158"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.6"
              />
              <rect x="278" y="186" width="10" height="20" rx="5" fill="#CBD5E1" />
              <path
                d="M 122 86 V 270"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.65"
              />
            </g>

            {/* Keranjang laundry (kanan) */}
            <g>
              <rect x="304" y="234" width="28" height="34" rx="12" fill="#FFFFFF" />
              <rect x="330" y="224" width="30" height="44" rx="13" fill="#93C5FD" />
              <rect x="354" y="240" width="24" height="28" rx="10" fill="#FDE68A" />
              <path
                d="M 296 258 H 382 L 372 310 Q 371 316 364 316 H 314 Q 307 316 306 310 Z"
                fill="url(#hero-basket)"
              />
              <rect x="290" y="248" width="98" height="14" rx="7" fill="#FBBF24" />
              <path
                d="M 314 272 L 310 302 M 339 272 V 302 M 364 272 L 368 302"
                stroke="#B45309"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.35"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Kartu melayang kiri atas */}
      <div className="float-card pointer-events-none absolute -left-1 top-6 flex items-center gap-2.5 rounded-2xl bg-white/95 px-3.5 py-3 shadow-xl shadow-brand-900/15 ring-1 ring-slate-900/5 backdrop-blur-sm sm:-left-5 sm:top-10">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-extrabold leading-tight text-slate-900">
            Express 24 Jam
          </span>
          <span className="mt-0.5 text-[11px] font-medium text-slate-500">
            Selesai tepat waktu
          </span>
        </span>
      </div>

      {/* Kartu melayang kanan bawah */}
      <div className="float-card-delay pointer-events-none absolute -right-1 bottom-20 flex items-center gap-2.5 rounded-2xl bg-white/95 px-3.5 py-3 shadow-xl shadow-brand-900/15 ring-1 ring-slate-900/5 backdrop-blur-sm sm:-right-5 sm:bottom-24">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-600">
          <Star className="h-5 w-5 fill-current" aria-hidden="true" />
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-extrabold leading-tight text-slate-900">
            4.9/5 Rating
          </span>
          <span className="mt-0.5 text-[11px] font-medium text-slate-500">
            500+ pelanggan puas
          </span>
        </span>
      </div>
    </div>
  );
}
