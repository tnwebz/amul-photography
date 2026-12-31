import { Star, ShieldCheck, ExternalLink } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/businessConfig";

function GoogleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

interface Review {
  id: number;
  name: string;
  designation: string;
  location: string;
  initials: string;
  rating: number;
  testimonial: string;
  project: string;
}

const reviewsRow1: Review[] = [
  {
    id: 1,
    name: "Karthik & Priya",
    designation: "Wedding Couple",
    location: "Agaram",
    initials: "KP",
    rating: 5,
    testimonial:
      "Pasupathi captured every emotion of our wedding beautifully. Looking through our album still brings back all the joy and warmth of that day.",
    project: "Traditional Wedding Photography",
  },
  {
    id: 2,
    name: "Anitha Raj",
    designation: "Family Client",
    location: "Arcot",
    initials: "AR",
    rating: 5,
    testimonial:
      "Calm, friendly, and very patient with kids during our family function. Every portrait turned out crisp, natural, and timeless.",
    project: "Birthday & Family Celebration",
  },
  {
    id: 3,
    name: "Vignesh & Divya",
    designation: "Engagement Couple",
    location: "Agaram, Arcot",
    initials: "VD",
    rating: 5,
    testimonial:
      "Loved the candid shots and lighting throughout our engagement evening. We didn't have to pose awkwardly—every frame felt genuine.",
    project: "Engagement Ceremony",
  },
  {
    id: 4,
    name: "Suresh Kumar",
    designation: "Event Host",
    location: "Arcot",
    initials: "SK",
    rating: 5,
    testimonial:
      "Professional coverage from start to finish. Punctual team, great framing, and smooth communication with Pasupathi throughout.",
    project: "Reception Coverage",
  },
  {
    id: 5,
    name: "Meena & Arun",
    designation: "Parents",
    location: "Agaram",
    initials: "MA",
    rating: 5,
    testimonial:
      "Our baby's naming ceremony photos are truly precious. Natural expressions and warm colors that our whole family cherishes.",
    project: "Naming Ceremony",
  },
  {
    id: 6,
    name: "Deepika S.",
    designation: "Portrait Client",
    location: "Arcot",
    initials: "DS",
    rating: 5,
    testimonial:
      "Amazing outdoor session! The angles, natural sunlight, and editing style made every photograph look like a magazine frame.",
    project: "Outdoor Portrait Shoot",
  },
];

const reviewsRow2: Review[] = [
  {
    id: 7,
    name: "Praveen & Swathi",
    designation: "Wedding Couple",
    location: "Arcot",
    initials: "PS",
    rating: 5,
    testimonial:
      "From the muhurtham rituals to the evening reception, Amul Photography didn't miss a single meaningful smile or blessing.",
    project: "Wedding & Reception",
  },
  {
    id: 8,
    name: "Lakshmi Narayanan",
    designation: "Homeowner",
    location: "Agaram",
    initials: "LN",
    rating: 5,
    testimonial:
      "Very warm and respectful team during our housewarming ceremony. Crisp photos with lovely candid family moments.",
    project: "Housewarming Ceremony",
  },
  {
    id: 9,
    name: "Revathi & Mohan",
    designation: "Expectant Parents",
    location: "Arcot",
    initials: "RM",
    rating: 5,
    testimonial:
      "Comfortable, relaxed maternity photoshoot. Pasupathi made us feel at ease and delivered elegant memories we will treasure forever.",
    project: "Maternity Session",
  },
  {
    id: 10,
    name: "Harish K.",
    designation: "Client",
    location: "Agaram",
    initials: "HK",
    rating: 5,
    testimonial:
      "Quick response on WhatsApp, clear planning, and genuinely thoughtful photography. Easily one of the best experiences we've had.",
    project: "Candid Photography",
  },
  {
    id: 11,
    name: "Keerthana & Bala",
    designation: "Couple",
    location: "Arcot",
    initials: "KB",
    rating: 5,
    testimonial:
      "Every picture feels natural and full of life. So glad we chose Amul Photography in Agaram for our special day.",
    project: "Pre-Wedding Outdoor Shoot",
  },
  {
    id: 12,
    name: "Senthil & Kavitha",
    designation: "Family Client",
    location: "Agaram",
    initials: "SK",
    rating: 5,
    testimonial:
      "Polite approach, eye for detail, and beautiful storytelling in every frame. Highly recommended for family events around Arcot.",
    project: "Family Event Coverage",
  },
];

function ReviewCard({ item }: { item: Review }) {
  return (
    <div className="w-[275px] sm:w-[325px] md:w-[360px] flex-shrink-0 rounded-2xl p-4 sm:p-5 bg-white/95 border border-[#AEAEAA]/35 shadow-[0_8px_20px_rgba(41,41,41,0.04)] hover:shadow-[0_14px_28px_rgba(232,90,12,0.10)] hover:border-[#E85A0C]/40 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Header: Monogram Avatar, Name & Role */}
        <div className="flex items-center gap-3 mb-2.5">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F0EAE2] border border-[#AEAEAA]/40 flex items-center justify-center flex-shrink-0 font-serif text-sm font-bold text-[#E85A0C]">
            {item.initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs sm:text-sm font-serif font-bold text-[#292929] truncate">
                {item.name}
              </h4>
              <ShieldCheck size={13} className="text-[#E85A0C] flex-shrink-0" />
            </div>
            <p className="text-[11px] text-[#5C5B57] font-medium truncate">
              {item.designation} · {item.location}
            </p>
          </div>
        </div>

        {/* 5 Stars */}
        <div className="flex items-center gap-0.5 mb-2 text-[#FF9A00]">
          {[...Array(item.rating)].map((_, s) => (
            <Star key={s} size={12} className="fill-[#FF9A00] text-[#FF9A00]" />
          ))}
          <span className="text-[10px] text-[#292929] ml-1.5 font-bold">5.0</span>
        </div>

        {/* Testimonial Quote */}
        <p className="text-xs sm:text-[13px] text-[#292929]/90 leading-relaxed line-clamp-3 mb-3">
          &ldquo;{item.testimonial}&rdquo;
        </p>
      </div>

      {/* Project Badge */}
      <div className="pt-2 border-t border-[#AEAEAA]/25 flex items-center justify-between text-[10px] text-[#5C5B57]">
        <span className="truncate max-w-[180px]">{item.project}</span>
        <span className="inline-flex items-center gap-1 text-[#292929] font-semibold flex-shrink-0 tracking-wide">
          <GoogleIcon className="h-3 w-3" />
          <span>Google</span>
        </span>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="texture-pearl-silk relative py-14 md:py-20 px-4 sm:px-8 lg:px-14 border-t border-[#AEAEAA]/30 select-none overflow-hidden"
    >
      {/* Subtle studio ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(232, 90, 12, 0.04) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#AEAEAA]/40 bg-white/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#292929] font-bold shadow-sm mb-3">
            <GoogleIcon className="h-4 w-4" />
            <span>Google Reviews</span>
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#292929] tracking-tight leading-[1.1] mb-3">
            Words From Our Happy Clients
          </h2>

          <p className="text-sm sm:text-base text-[#5C5B57] max-w-xl mx-auto leading-relaxed mb-5">
            Kind reflections from couples and families captured by{" "}
            {BUSINESS_CONFIG.businessName} in {BUSINESS_CONFIG.city} &amp;{" "}
            {BUSINESS_CONFIG.nearbyTown}.
          </p>

          {/* Trust Badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-1.5 rounded-full bg-white/90 border border-[#AEAEAA]/40 shadow-sm">
            <div className="flex -space-x-2 overflow-hidden">
              {reviewsRow1.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-white bg-[#F0EAE2] font-serif text-[10px] font-bold text-[#E85A0C]"
                >
                  {r.initials}
                </div>
              ))}
            </div>
            <div className="w-[1px] h-4 bg-[#AEAEAA]/50" />
            <div className="flex items-center gap-1.5">
              <div className="flex items-center text-[#FF9A00]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-[#FF9A00] text-[#FF9A00]" />
                ))}
              </div>
              <span className="text-xs font-bold text-[#292929]">5.0</span>
              <span className="text-xs text-[#5C5B57] font-medium hidden sm:inline">
                · {BUSINESS_CONFIG.businessName}
              </span>
            </div>
          </div>
        </div>

        {/* 2 Staggered Marquee Rows */}
        <div className="flex flex-col gap-4">
          {/* ROW 1: Right to Left */}
          <div className="relative w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max animate-marquee items-stretch gap-4 hover:[animation-play-state:paused]">
              {reviewsRow1.concat(reviewsRow1).map((item, idx) => (
                <ReviewCard key={`row1-${idx}`} item={item} />
              ))}
            </div>
          </div>

          {/* ROW 2: Left to Right */}
          <div className="relative w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max animate-marquee-reverse items-stretch gap-4 hover:[animation-play-state:paused]">
              {reviewsRow2.concat(reviewsRow2).map((item, idx) => (
                <ReviewCard key={`row2-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Review Us on Google CTA */}
        <div className="mt-8 text-center">
          <a
            href={BUSINESS_CONFIG.googleMapsHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#AEAEAA]/50 bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-[#292929] shadow-sm transition-all hover:border-[#E85A0C] hover:text-[#E85A0C] hover:shadow-md hover:-translate-y-0.5"
          >
            <GoogleIcon className="h-4 w-4" />
            <span>Review Us on Google</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#5C5B57]" />
          </a>
        </div>
      </div>
    </section>
  );
}

export { TestimonialsSection as ReviewSection };
