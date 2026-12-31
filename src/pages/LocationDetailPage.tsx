import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { MapPin, Navigation, Phone, MessageSquare, Mail, ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { CONFIRMED_LOCATIONS, type ConfirmedLocationSlug } from "@/data/locations";
import { SeoHead } from "@/components/SeoHead";
import { Footer } from "@/components/Footer";
import { trackEvent } from "@/lib/analytics";

export function LocationDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!slug || !(slug in CONFIRMED_LOCATIONS)) {
    return <Navigate to="/locations" replace />;
  }

  const loc = CONFIRMED_LOCATIONS[slug as ConfirmedLocationSlug];
  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/+$/, "");

  const jsonLd = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Locations", item: `${baseUrl}/locations` },
        { "@type": "ListItem", position: 3, name: loc.name, item: `${baseUrl}/locations/${loc.slug}` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: loc.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#292929]">
      <SeoHead
        title={loc.seoTitle}
        description={loc.seoDescription}
        path={`/locations/${loc.slug}`}
        jsonLd={jsonLd}
      />

      <header className="sticky top-0 z-40 border-b border-[#AEAEAA]/30 bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur sm:px-8 sm:py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Link
            to="/locations"
            className="shrink-0 rounded-full border border-[#AEAEAA]/50 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#292929] transition-all hover:border-[#E85A0C] hover:text-[#E85A0C]"
          >
            ← All Locations
          </Link>
          <span className="font-serif text-lg font-bold text-[#292929] sm:text-xl truncate">
            {BUSINESS_CONFIG.businessName} · {loc.name}
          </span>
          <a
            href={BUSINESS_CONFIG.googleMapsHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("direct_us_click", `location_${loc.slug}_header`)}
            className="texture-orange-suede shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white"
          >
            Direct Us
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="texture-crushed-paper px-4 py-12 sm:px-8 sm:py-16 lg:px-14 border-b border-[#AEAEAA]/30">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5C5B57]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-[#E85A0C]">
                    Home
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link to="/locations" className="hover:text-[#E85A0C]">
                    Locations
                  </Link>
                </li>
                <li>/</li>
                <li className="font-semibold text-[#292929]">{loc.name}</li>
              </ol>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#AEAEAA]/40 bg-white/85 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E85A0C]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{loc.region}</span>
            </span>

            <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#292929] sm:text-5xl">
              {loc.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5C5B57]">
              {loc.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BUSINESS_CONFIG.whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("whatsapp_click", `location_${loc.slug}`)}
                className="texture-orange-suede inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
              <a
                href={BUSINESS_CONFIG.googleMapsHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("direct_us_click", `location_${loc.slug}`)}
                className="inline-flex items-center gap-2 rounded-full border border-[#AEAEAA]/60 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
              >
                <Navigation className="h-4 w-4 text-[#E85A0C]" />
                <span>Direct Us</span>
              </a>
            </div>
          </div>
        </section>

        {/* Overview & Contact Card */}
        <section className="texture-botanical px-4 py-12 sm:px-8 sm:py-16 lg:px-14 border-b border-[#AEAEAA]/30">
          <div className="mx-auto max-w-5xl grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292929]">
                About {BUSINESS_CONFIG.businessName} in {loc.name}
              </h2>
              {loc.overview.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#5C5B57]">
                  {paragraph}
                </p>
              ))}
              <p className="text-sm font-medium text-[#292929] pt-2">
                {loc.studioVisitNote}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="luxury-card rounded-2xl p-6 space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#292929]">
                  Contact {BUSINESS_CONFIG.ownerName}
                </h3>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  onClick={() => trackEvent("phone_click", `location_${loc.slug}_card`)}
                  className="flex items-center gap-3 text-sm text-[#292929] hover:text-[#E85A0C]"
                >
                  <Phone className="h-4 w-4 text-[#E85A0C]" />
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.emailHref}
                  onClick={() => trackEvent("email_click", `location_${loc.slug}_card`)}
                  className="flex items-center gap-3 text-sm text-[#292929] hover:text-[#E85A0C] break-all"
                >
                  <Mail className="h-4 w-4 text-[#E85A0C]" />
                  <span>{BUSINESS_CONFIG.email}</span>
                </a>
                <div className="pt-2 border-t border-[#AEAEAA]/30">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5B57] mb-3">
                    Explore Collections
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {loc.featuredCollections.map((col) => (
                      <Link
                        key={col.slug}
                        to={`/collections/${col.slug}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[#AEAEAA]/50 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
                      >
                        <span>{col.label}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location FAQs */}
        <section className="texture-pearl-silk px-4 py-12 sm:px-8 sm:py-16 lg:px-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292929]">
              {loc.name} Photography FAQs
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {loc.faqs.map((faq) => (
                <article key={faq.question} className="luxury-card rounded-2xl p-5">
                  <h3 className="font-serif text-lg font-bold text-[#292929]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5B57]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
