import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Little Sprouts Daycare | Safe & Loving Childcare",
  description:
    "Little Sprouts Daycare provides safe, nurturing, and educational childcare for infants, toddlers, and preschoolers in Springfield, USA.",
  keywords: [
    "daycare",
    "childcare",
    "preschool",
    "infant care",
    "toddler care",
    "daycare near me",
    "childcare center",
    "Springfield daycare",
  ],
  openGraph: {
    title: "Little Sprouts Daycare | Safe & Loving Childcare",
    description:
      "Safe, loving, and educational childcare for infants, toddlers, and preschoolers.",
    url: "https://exampledaycare.com",
    siteName: "Little Sprouts Daycare",
    images: [
      {
        url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Children playing at daycare",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://exampledaycare.com",
  },
};

const programs = [
  {
    title: "Infant Care",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Calm routines, nurturing support, and a safe environment for your little one.",
  },
  {
    title: "Toddler Program",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Play-based learning and daily activities that help toddlers grow.",
  },
  {
    title: "Preschool Readiness",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
];

const highlights = [
  "Licensed and experienced caregivers",
  "Safe and secure learning environment",
  "Age-appropriate play and learning activities",
  "Healthy meals and snack options",
  "Convenient hours for busy families",
  "Daily updates and open communication",
];

const faqs = [
  {
    question: "What ages do you accept?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. We offer care for infants, toddlers, and preschool-aged children.",
  },
  {
    question: "Do you offer full-time and part-time care?",
    answer:
      "Yes. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    question: "How do I schedule a tour?",
    answer:
      "Excepteur sint occaecat cupidatat non proident. Contact us by phone, email, or the inquiry form below to schedule a visit.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ChildCare",
    name: "Little Sprouts Daycare",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80",
    description:
      "Safe, loving, and educational childcare for infants, toddlers, and preschoolers in Springfield, USA.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Sunshine Lane",
      addressLocality: "Springfield",
      addressRegion: "SC",
      postalCode: "29000",
      addressCountry: "US",
    },
    telephone: "+1-555-123-4567",
    email: "hello@exampledaycare.com",
    url: "https://exampledaycare.com",
    openingHours: "Mo-Fr 07:00-18:00",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-white text-slate-900">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="text-lg font-bold tracking-tight">
              Little Sprouts Daycare
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden gap-6 md:flex"
            >
              <a
                href="#about"
                className="text-sm font-medium hover:text-slate-600"
              >
                About
              </a>
              <a
                href="#programs"
                className="text-sm font-medium hover:text-slate-600"
              >
                Programs
              </a>
              <a
                href="#testimonials"
                className="text-sm font-medium hover:text-slate-600"
              >
                Reviews
              </a>
              <a
                href="#faq"
                className="text-sm font-medium hover:text-slate-600"
              >
                FAQ
              </a>
              <a
                href="#contact"
                className="text-sm font-medium hover:text-slate-600"
              >
                Contact
              </a>
            </nav>

            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Schedule a Tour
            </a>
          </div>
        </header>

        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="relative min-h-[75vh]">
            <Image
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1600&q=80"
              alt="Happy children learning and playing in a daycare classroom"
              fill
              priority
              className="object-cover"
            />

            <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
              <div className="max-w-3xl text-white">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                  Trusted Childcare in Springfield
                </p>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  Safe, Loving, and Educational Daycare for Growing Families
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-white/90 sm:text-xl">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. We
                  provide nurturing childcare, structured learning, and a warm
                  environment where children feel safe, supported, and ready to
                  grow.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100"
                  >
                    Schedule a Tour
                  </a>
                  <a
                    href="#programs"
                    className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    View Programs
                  </a>
                </div>

                <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <p className="text-2xl font-bold">10+ Years</p>
                    <p className="text-sm text-white/80">Caring for families</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <p className="text-2xl font-bold">Mon–Fri</p>
                    <p className="text-sm text-white/80">7:00 AM – 6:00 PM</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <p className="text-2xl font-bold">Infants–Pre-K</p>
                    <p className="text-sm text-white/80">Programs by age</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
            <div>
              <h2 className="text-base font-bold">Licensed Care</h2>
              <p className="mt-2 text-sm text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold">Safe Environment</h2>
              <p className="mt-2 text-sm text-slate-600">
                Sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold">Learning Through Play</h2>
              <p className="mt-2 text-sm text-slate-600">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco.
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                About Our Daycare
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                A warm place where children feel safe, seen, and supported
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold">{item}</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs */}
        <section id="programs" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Programs
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Childcare programs designed for every stage
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-slate-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our
              programs are built to support learning, confidence, and healthy
              development through each age and stage.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {programs.map((program, index) => (
                <article
                  key={program.title}
                  className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200"
                >
                  <div className="relative h-60">
                    <Image
                      src={`https://images.unsplash.com/photo-${
                        index === 0
                          ? "1516627145497-ae6968895b74"
                          : index === 1
                          ? "1544717305-2782549b5136"
                          : "1509062522246-3755977927d7"
                      }?auto=format&fit=crop&w=900&q=80`}
                      alt={program.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold">{program.title}</h3>
                    <p className="mt-3 text-slate-600">{program.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Our Space
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Clean, cheerful, and designed for little learners
                </h2>
              </div>
              <p className="max-w-2xl text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Show
                parents the environment before they ever step in the door.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
              ].map((src, i) => (
                <div
                  key={i}
                  className="relative h-64 overflow-hidden rounded-3xl"
                >
                  <Image
                    src={src}
                    alt={`Daycare gallery image ${i + 1}`}
                    fill
                    className="object-cover transition duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Parent Reviews
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Families trust us with what matters most
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our child feels loved, safe, and excited to go every morning.",
                "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. The staff is kind, attentive, and communicative.",
                "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
              ].map((quote, i) => (
                <blockquote
                  key={i}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <p className="text-lg leading-8 text-white/90">“{quote}”</p>
                  <footer className="mt-6 text-sm font-semibold text-white/70">
                    Parent Name {i + 1}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              FAQ
            </p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight sm:text-4xl">
              Common questions from parents
            </h2>

            <div className="mt-12 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <summary className="cursor-pointer list-none text-lg font-semibold">
                    {faq.question}
                  </summary>
                  <p className="mt-4 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-slate-50 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Contact Us
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to schedule a tour?
              </h2>
              <p className="mt-4 max-w-xl text-lg text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reach
                out today to ask questions, check availability, or schedule an
                in-person tour.
              </p>

              <div className="mt-8 space-y-4 text-slate-700">
                <p>
                  <span className="font-semibold">Address:</span> 123 Sunshine
                  Lane, Springfield, SC 29000
                </p>
                <p>
                  <span className="font-semibold">Phone:</span> (555) 123-4567
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  hello@exampledaycare.com
                </p>
                <p>
                  <span className="font-semibold">Hours:</span> Monday–Friday,
                  7:00 AM – 6:00 PM
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <form className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Parent Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Jane Smith"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us a little about your childcare needs..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <p>© 2026 Little Sprouts Daycare. All rights reserved.</p>
            <nav className="flex gap-4">
              <a href="#" className="hover:text-slate-900">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-slate-900">
                Terms
              </a>
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}
