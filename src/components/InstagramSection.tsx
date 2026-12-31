import { ArrowUpRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { trackEvent } from "@/lib/analytics";

function InstagramGradientIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="instaGradIcon" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        ry="5"
        stroke="url(#instaGradIcon)"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4.2" stroke="url(#instaGradIcon)" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="url(#instaGradIcon)" />
    </svg>
  );
}

export function InstagramSection() {
  return (
    <section
      id="instagram"
      className="texture-crushed-paper relative z-20 px-4 py-12 sm:px-8 sm:py-16 lg:px-14 border-t border-[#AEAEAA]/30"
    >
      <div className="mx-auto max-w-4xl">
        <div className="luxury-card rounded-3xl px-4 py-8 sm:px-10 sm:py-10 text-center flex flex-col items-center gap-4 overflow-hidden">
          {/* Instagram Gradient Logo */}
          <a
            href={BUSINESS_CONFIG.instagramHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("instagram_click", "instagram_section_icon")}
            aria-label={`Follow ${BUSINESS_CONFIG.instagramHandle} on Instagram`}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#AEAEAA]/30 bg-white shadow-sm transition-transform hover:scale-105"
          >
            <InstagramGradientIcon className="h-9 w-9" />
          </a>

          {/* Handle in Instagram Color Theme */}
          <h2 className="w-full max-w-full font-serif text-[clamp(1.35rem,5.8vw,2.5rem)] font-bold tracking-tight leading-tight text-center">
            <span className="inline-block max-w-full break-all sm:break-normal bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] bg-clip-text text-transparent">
              {BUSINESS_CONFIG.instagramHandle}
            </span>
          </h2>

          <p className="max-w-md text-sm text-[#5C5B57] leading-relaxed">
            Follow our latest wedding frames, portraits, and behind-the-scenes stories on Instagram.
          </p>

          <a
            href={BUSINESS_CONFIG.instagramHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("instagram_click", "instagram_section_cta")}
            className="mt-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <span>Follow Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
