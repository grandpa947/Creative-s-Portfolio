import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import Blog from "@/components/Blog";
import Faq from "@/components/FAQ";
import Newsletter from "@/components/Newsletter";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Design, Web Development, UI/UX & Graphic Design",
  description:
    "Designed by Touch — modern & responsive website design, fast & secure web development, user-focused UI/UX design and graphic design for standout brand visibility. Get a free quote today.",
};

// LocalBusiness structured data for SEO.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  telephone: SITE.phone,
  email: SITE.email,
  // TODO: Replace with the real, verified office address + geo coords before launch.
  address: {
    "@type": "PostalAddress",
    streetAddress: "Westlands",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  url: "https://designedbytouch.example.com",
  description: SITE.description,
  slogan: SITE.tagline,
  priceRange: "$$",
  openingHours: "Mo-Fr 08:00-18:00",
  areaServed: "Worldwide",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />

      <Hero />
      <Ticker />
      <About />
      <Ticker />
      <Services />
      <WhyChooseUs />
      <Ticker />
      <Process />
      <Portfolio />
      <Ticker />
      <Awards />
      <Contact />
      <Testimonials />
      <Team />
      <Blog />
      <Ticker />
      <Faq />
      <Newsletter />
    </>
  );
}
