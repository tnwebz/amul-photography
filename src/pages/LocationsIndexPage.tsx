import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight, Navigation, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { CONFIRMED_LOCATION_LIST } from "@/data/locations";
import { SeoHead } from "@/components/SeoHead";
import { Footer } from "@/components/Footer";
import { trackEvent } from "@/lib/analytics";

export function LocationsIndexPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/+$/, "");

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#292929]">
      <SeoHead
        title="Locations | Amul Photography in Agaram & Arcot"
        description="Explore Amul Photography service locations in Agaram and Arcot, Tamil Nadu. Contact Pasupathi at +91 9345191767 or get Google Maps directions."
        path="/locations"
        jsonLd={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
            { "@type": "ListItem", position: 2, name: "Locations", item: `${baseUrl}/locations` },
          ],
        }}
      />

      <header className="sticky top-0 z-40 border-b border-[#AEAEAA]/30 bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur sm:px-8 sm:py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Link
            to="/"
            className="shrink-0 rounded-full border border-[#AEAEAA]/50 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#292929] transition-all hover:border-[#E85A0C] hover:text-[#E85A0C]"
          >
            ← Back to Home
          </Link>
          <span className="font-serif text-lg font-bold text-[#292929] sm:text-xl">
            {BUSINESS_CONFIG.businessName}
          </span>
          <a
            href={BUSINESS_CONFIG.googleMapsHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("direct_us_click", "locations_header")}
            className="texture-orange-suede shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white"
          >
            Direct Us
          </a>
        </div>
      </header>

      <main className="flex-1 texture-crushed-paper px-4 py-12 sm:px-8 sm:py-16 lg:px-14">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5C5B57]">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-[#E85A0C]">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-[#292929]">Locations</li>
            </ol>
          </nav>

          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#292929] sm:text-5xl">
            Photography Locations: Agaram &amp; Arcot
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5C5B57]">
            {BUSINESS_CONFIG.businessName} is based in Agaram, near Arcot, Tamil Nadu. Explore
            dedicated local information for our primary studio location and nearby Arcot coverage.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CONFIRMED_LOCATION_LIST.map((loc) => (
              <article
                key={loc.slug}
                className="luxury-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0EAE2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E85A0C]">
                    <MapPin className="h-3 w-3" />
                    <span>{loc.priorityLabel}</span>
                  </span>
                  <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-[#292929]">
                    {loc.h1}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5B57]">
                    {loc.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[#AEAEAA]/30">
                  <Link
                    to={`/locations/${loc.slug}`}
                    className="texture-orange-suede inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
                  >
                    <span>Explore {loc.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={BUSINESS_CONFIG.phoneHref}
                    onClick={() => trackEvent("phone_click", `locations_${loc.slug}`)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#AEAEAA]/50 bg-white px-4 py-2.5 text-xs font-semibold text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#E85A0C]" />
                    <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 luxury-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#292929]">
                Need Directions to {BUSINESS_CONFIG.businessName}?
              </h2>
              <p className="mt-1 text-sm text-[#5C5B57]">
                Open our verified Google Maps destination in Agaram, near Arcot.
              </p>
            </div>
            <a
              href={BUSINESS_CONFIG.googleMapsHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("direct_us_click", "locations_index_card")}
              className="texture-orange-suede inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              <Navigation className="h-4 w-4" />
              <span>Direct Us</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
