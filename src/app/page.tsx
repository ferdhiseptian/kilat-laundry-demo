import { Advantages } from "@/components/Advantages";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const { business, location } = siteConfig;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.description,
    telephone: `+${business.whatsappNumber}`,
    priceRange: "Rp 7.000 - Rp 35.000",
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: business.city,
      addressCountry: "ID",
    },
    hasMap: location.googleMapsLink,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main>
        <Hero />
        <Advantages />
        <Services />
        <Gallery />
        <Testimonials />
        <Location />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
