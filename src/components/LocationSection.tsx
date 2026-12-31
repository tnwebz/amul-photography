import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { trackEvent } from "@/lib/analytics";

export function LocationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = width < 640 ? 280 : 320;
      if (width > 0) {
        setSize((prev) =>
          prev && Math.abs(prev.width - width) < 8 && prev.height === height
            ? prev
            : { width, height }
        );
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // Re-key the iframe whenever the viewport bucket changes so Google Maps fills the exact box on mobile & desktop
  const iframeKey = size ? `${Math.round(size.width / 20) * 20}x${size.height}` : "loading";

  return (
    <section
      id="location"
      className="texture-champagne-watercolor relative z-20 px-4 py-12 sm:px-8 sm:py-16 lg:px-14 border-t border-[#AEAEAA]/30"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Compact Left Column: Location Name & Direct Us */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#AEAEAA]/40 bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E85A0C]">
              <MapPin className="h-3 w-3" />
              <span>Visit Us</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#292929] leading-tight">
              Find Us
            </h2>

            <p className="text-sm text-[#5C5B57] leading-relaxed">
              <strong className="text-[#292929]">{BUSINESS_CONFIG.businessName}</strong>
              <br />
              {BUSINESS_CONFIG.locationLabel}
            </p>

            <a
              href={BUSINESS_CONFIG.googleMapsHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("direct_us_click", "location_section")}
              className="texture-orange-suede inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Direct Us</span>
            </a>
          </div>

          {/* Right Column: Live Embedded Google Map */}
          <div className="lg:col-span-8 w-full min-w-0">
            <div className="luxury-card w-full overflow-hidden rounded-2xl p-1.5 sm:p-2 bg-white">
              <div
                ref={containerRef}
                className="w-full overflow-hidden rounded-xl bg-[#F0EAE2]"
                style={{ height: size ? `${size.height}px` : "280px" }}
              >
                {size && (
                  <iframe
                    key={iframeKey}
                    title="Amul Photography — Agaram, near Arcot, Tamil Nadu"
                    src="https://maps.google.com/maps?q=Agaram,+Arcot,+Tamil+Nadu&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width={size.width}
                    height={size.height}
                    style={{
                      border: 0,
                      width: `${size.width}px`,
                      height: `${size.height}px`,
                      display: "block",
                    }}
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
