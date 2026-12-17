import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder galeri bawaan berupa SVG lokal di public/images.
    //Jika klien memakai foto JPG/PNG/WebP, pengaturan ini tetap aman.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
