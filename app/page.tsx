import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Luxury Daycare in Columbia, SC | Little Sprouts Childcare",
  description:
    "Premium childcare in Columbia, SC offering a safe, nurturing, and enriching environment for infants, toddlers, and preschoolers.",
  keywords: [
    "daycare Columbia SC",
    "childcare Columbia SC",
    "preschool Columbia SC",
    "infant care Columbia SC",
    "toddler daycare Columbia",
    "daycare near me Columbia SC",
  ],
  alternates: {
    canonical: "https://exampledaycare.com",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ChildCare",
    name: "Little Sprouts Daycare",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Columbia",
      addressRegion: "SC",
      addressCountry: "US",
    },
    telephone: "+1-555-123-4567",
    url: "https://exampledaycare.com",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-[#f8f7f4] text-slate-900">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <span className="text-lg font-semibold tracking-wide">
              Little Sprouts
            </span>

            <nav className="hidden gap-8 md:flex text-sm font-medium text-slate-600">
              <a href="#about" className="hover:text-slate-900">
                About
              </a>
              <a href="#programs" className="hover:text-slate-900">
                Programs
              </a>
              <a href="#contact" className="hover:text-slate-900">
                Contact
              </a>
            </nav>

            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Schedule Tour
            </a>
          </div>
        </header>

        {/* Hero */}
        <section className="relative">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative h-[85vh]">
            <Image
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1600&q=80"
              alt="Premium daycare in Columbia SC"
              fill
              priority
              className="object-cover"
            />

            <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
              <div className="max-w-2xl text-white">
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                  Columbia, South Carolina
                </p>

                <h1 className="mt-4 text-5xl font-semibold leading-tight">
                  Premium Childcare Designed for Modern Families
                </h1>

                <p className="mt-6 text-lg text-white/90">
                  A calm, nurturing environment where your child is cared for,
                  supported, and encouraged to grow with confidence.
                </p>

                <div className="mt-8 flex gap-4">
                  <a
                    href="#contact"
                    className="rounded-full bg-white px-6 py-3 font-semibold text-slate-900"
                  >
                    Book a Tour
                  </a>
                  <a
                    href="#programs"
                    className="rounded-full border border-white/70 px-6 py-3 font-semibold text-white hover:bg-white/10"
                  >
                    Explore Programs
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                About Us
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
                Childcare in Columbia, SC that feels like family
              </h2>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. We
                combine structured learning with a warm, home-like environment
                where children feel safe and supported.
              </p>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                Every child receives individualized attention to help them grow
                emotionally, socially, and academically.
              </p>
            </div>

            <div className="relative h-100 overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80"
                alt="Daycare environment"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Programs */}
        <section id="programs" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-4xl font-semibold">Programs for Every Stage</h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {["Infants", "Toddlers", "Pre-K"].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-slate-200 bg-[#fafafa] p-8"
                >
                  <h3 className="text-xl font-semibold">{item}</h3>
                  <p className="mt-4 text-slate-600">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-slate-900 py-24 text-white">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="text-4xl font-semibold">
              Trusted by Columbia Families
            </h2>

            <p className="mt-8 text-xl text-white/80 max-w-3xl mx-auto">
              “This daycare completely changed our lives. We finally feel
              confident and at peace leaving our child here.”
            </p>
          </div>
        </section>

        {/* Contact + Map */}
        <section id="contact" className="py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="text-4xl font-semibold">
                Visit Us in Columbia, SC
              </h2>

              <p className="mt-6 text-lg text-slate-600">
                Schedule a tour and see why families trust us with their
                children.
              </p>

              <div className="mt-8 space-y-3 text-slate-700">
                <p>
                  <strong>Phone:</strong> (555) 123-4567
                </p>
                <p>
                  <strong>Email:</strong> hello@example.com
                </p>
                <p>
                  <strong>Hours:</strong> Mon–Fri 7AM–6PM
                </p>
              </div>

              <a
                href="#"
                className="mt-8 inline-block rounded-full bg-slate-900 px-6 py-3 font-semibold text-white"
              >
                Book Your Tour
              </a>
            </div>

            {/* Google Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-200">
              <iframe
                src="https://www.google.com/maps?q=Columbia,SC&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                className="h-100 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
          © 2026 Little Sprouts Daycare — Columbia, South Carolina
        </footer>
      </main>
    </>
  );
}
