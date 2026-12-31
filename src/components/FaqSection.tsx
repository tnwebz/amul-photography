import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/businessConfig";

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "Where is Amul Photography located?",
    answer:
      "Amul Photography is located in Agaram, near Arcot, Tamil Nadu, India. You can open exact turn-by-turn directions using our verified Google Maps Direct Us link.",
  },
  {
    question: "How do I contact Amul Photography?",
    answer:
      "You can contact founder Pasupathi directly by calling or messaging +91 9345191767 on WhatsApp, or by emailing amulphotography2023@gmail.com.",
  },
  {
    question: "How do I book a photography session?",
    answer:
      "To book a session, share your event date, occasion, and location through our online enquiry form or message Pasupathi directly on WhatsApp at +91 9345191767.",
  },
  {
    question: "Does Amul Photography serve Arcot?",
    answer:
      "Yes. Based in Agaram right near Arcot, Amul Photography serves both Agaram and Arcot for weddings, candid moments, portraits, and family celebrations.",
  },
  {
    question: "How can I view the photography portfolio?",
    answer:
      "You can explore our interactive 3D Gallery and curated collection pages right here on our website, or follow our visual journal on Instagram at @amul__photography.",
  },
  {
    question: "How do I get directions to the studio?",
    answer:
      "Click any 'Direct Us' button on the website (in the Location section or Footer) to open Amul Photography's verified Google Maps destination.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="texture-pearl-silk relative z-20 px-4 py-12 sm:px-8 sm:py-16 lg:px-14 border-t border-[#AEAEAA]/30"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-8">
          <span className="inline-block rounded-full border border-[#AEAEAA]/40 bg-white/85 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E85A0C]">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#292929] sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5C5B57]">
            Quick answers about {BUSINESS_CONFIG.businessName} in {BUSINESS_CONFIG.city},{" "}
            {BUSINESS_CONFIG.nearbyTown}.
          </p>
        </div>

        {/* Compact Collapsible Accordion (keeps answers in DOM for SEO/AEO crawlability) */}
        <div className="space-y-2.5">
          {HOMEPAGE_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-[#AEAEAA]/40 bg-white/95 shadow-sm transition-colors hover:border-[#E85A0C]/40"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-[#292929] leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#E85A0C] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-3.5 pt-0 text-xs sm:text-sm leading-relaxed text-[#5C5B57] border-t border-[#AEAEAA]/20">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
