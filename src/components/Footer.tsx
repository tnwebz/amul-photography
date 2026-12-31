import { Link } from "react-router-dom";
import { Mail, MapPin, MessageSquare, Phone, Navigation } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { trackEvent } from "@/lib/analytics";

const QUICK_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#F0EAE2] py-8 sm:py-12 px-4 sm:px-8 text-[#292929] border-t border-[#AEAEAA]/40">
      <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1fr_1fr] gap-5 sm:gap-8 lg:gap-10">
        {/* Brand & Owner */}
        <div className="col-span-2 md:col-span-1 flex flex-col gap-2.5">
          <div className="flex items-center gap-3">
            <img
              src={BUSINESS_CONFIG.logoPath}
              alt={`${BUSINESS_CONFIG.businessName} Logo`}
              className="h-9 w-auto sm:h-12 object-contain shrink-0"
              draggable={false}
            />
            <div>
              <h2 className="font-serif text-lg sm:text-2xl font-bold tracking-wide text-[#292929] leading-tight">
                {BUSINESS_CONFIG.businessName}
              </h2>
              <p className="text-[#E85A0C] text-[11px] sm:text-xs italic font-medium">
                &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;
              </p>
            </div>
          </div>
          <p className="text-xs text-[#5C5B57]">
            <span className="font-semibold text-[#292929]">{BUSINESS_CONFIG.ownerName}</span> ·{" "}
            {BUSINESS_CONFIG.city}, {BUSINESS_CONFIG.nearbyTown}
          </p>
        </div>

        {/* Quick Navigation Links */}
        <div className="flex flex-col gap-2">
          <h3 className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#E85A0C]">
            Links
          </h3>
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs sm:text-sm text-[#5C5B57]"
          >
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#E85A0C] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link to="/locations/agaram" className="hover:text-[#E85A0C] transition-colors">
              Agaram
            </Link>
            <Link to="/locations/arcot" className="hover:text-[#E85A0C] transition-colors">
              Arcot
            </Link>
          </nav>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-2">
          <h3 className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#E85A0C]">
            Contact
          </h3>

          <a
            href={BUSINESS_CONFIG.phoneHref}
            onClick={() => trackEvent("phone_click", "footer")}
            className="flex items-center gap-2 text-xs sm:text-sm text-[#292929] hover:text-[#E85A0C] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#E85A0C]" />
            <span>{BUSINESS_CONFIG.phoneDisplay}</span>
          </a>

          <a
            href={BUSINESS_CONFIG.emailHref}
            onClick={() => trackEvent("email_click", "footer")}
            className="flex items-center gap-2 text-xs sm:text-sm text-[#292929] hover:text-[#E85A0C] transition-colors break-all"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#E85A0C]" />
            <span className="truncate">{BUSINESS_CONFIG.email}</span>
          </a>

          <a
            href={BUSINESS_CONFIG.whatsappHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("whatsapp_click", "footer")}
            className="flex items-center gap-2 text-xs sm:text-sm text-emerald-700 hover:underline font-medium"
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Connect & Location */}
        <div className="col-span-2 md:col-span-1 flex flex-wrap md:flex-col items-center md:items-start gap-2.5">
          <h3 className="hidden md:block text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#E85A0C]">
            Visit
          </h3>

          <a
            href={BUSINESS_CONFIG.instagramHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("instagram_click", "footer")}
            className="flex items-center gap-2 text-xs sm:text-sm text-[#292929] hover:text-[#E85A0C] transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-[#E85A0C] shrink-0"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>{BUSINESS_CONFIG.instagramHandle}</span>
          </a>

          <a
            href={BUSINESS_CONFIG.googleMapsHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("direct_us_click", "footer_link")}
            className="hidden md:flex items-center gap-2 text-xs sm:text-sm text-[#292929] hover:text-[#E85A0C] transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-[#E85A0C] shrink-0" />
            <span>Agaram, Arcot</span>
          </a>

          <a
            href={BUSINESS_CONFIG.googleMapsHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("direct_us_click", "footer_cta")}
            className="texture-orange-suede inline-flex w-fit items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm transition-all hover:shadow-md ml-auto md:ml-0"
          >
            <Navigation className="h-3 w-3" />
            <span>Direct Us</span>
          </a>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 border-t border-[#AEAEAA]/40 pt-4 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center sm:text-left">
        <div className="text-[11px] sm:text-xs text-[#5C5B57] font-medium">
          &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.businessName}. All rights reserved.
        </div>
        {/* Visible, crawlable TNWebz attribution link */}
        <p className="text-[11px] sm:text-xs text-[#5C5B57]">
          Website designed and developed by{" "}
          <a
            href={BUSINESS_CONFIG.developer.url}
            target="_blank"
            rel="nofollow noopener"
            onClick={() => trackEvent("tnwebz_attribution_click", "footer")}
            className="font-semibold text-[#292929] underline decoration-[#E85A0C]/60 underline-offset-4 transition-colors hover:text-[#E85A0C]"
          >
            {BUSINESS_CONFIG.developer.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
