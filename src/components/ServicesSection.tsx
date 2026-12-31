"use client";

import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Camera, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICE_META, type ServiceSlug } from "@/data/gallery";
import { useAdmin } from "@/hooks/useAdmin";
import { useSiteAssets, type CustomService } from "@/hooks/useSiteAssets";
import { AdminUploadModal } from "./AdminUploadModal";
import {
  CoverflowCarousel,
  type CoverflowCarouselItem,
} from "@/components/ui/coverflow-carousel";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary";

// Base (built-in) service slugs — always available
const BASE_SERVICES: ServiceSlug[] = [
  "birthday",
  "hindu_wedding",
  "christian_wedding",
  "naming_ceremony",
  "engagement",
  "housewarming",
  "puberty",
  "aldhi",
  "reception",
  "bangle_ceremony",
  "salangai_poojai",
  "maternity",
  "model_shoot",
  "gift_items",
];

export function ServicesSection() {
  const navigate = useNavigate();
  const { isAdmin } = useAdmin();
  const {
    assets,
    updateServiceCover,
    resetAsset,
    updateServiceOrder,
    addCustomService,
    removeCustomService,
    updateServiceDescription,
    removeServiceFromOrder,
  } = useSiteAssets();

  // Active slide index across both desktop & mobile views — starts at index 1 so cards flank both sides from the first view
  const [activeIndex, setActiveIndex] = useState(1);

  // Admin editing modal state
  const [editingServiceIndex, setEditingServiceIndex] = useState<number | null>(
    null,
  );

  // Window width tracking for responsive coverflow spacing & depth
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Build effective service list (order + custom services from Firestore) ──
  const customServices = assets.customServices || [];
  const customSlugs = customServices.map((s) => s.slug);

  // Merge custom services + Firestore description overrides into a single lookup
  const allServiceMeta = useMemo(() => {
    const merged: Record<
      string,
      { title: string; description: string; image: string }
    > = {
      ...SERVICE_META,
    };
    // Apply custom catalog entries
    for (const cs of customServices) {
      merged[cs.slug] = {
        title: cs.title,
        description: cs.description,
        image: cs.image,
      };
    }
    // Apply admin-saved title/description overrides (wins over defaults)
    const overrides = assets.serviceDescriptions || {};
    for (const [slug, ov] of Object.entries(overrides)) {
      if (merged[slug]) {
        merged[slug] = {
          ...merged[slug],
          title: ov.title || merged[slug].title,
          description: ov.description || merged[slug].description,
        };
      }
    }
    return merged;
  }, [customServices, assets.serviceDescriptions]);

  // All slugs combined (base + custom)
  const allSlugs = useMemo(() => {
    const base = [...BASE_SERVICES] as string[];
    for (const cs of customServices) {
      if (!base.includes(cs.slug)) base.push(cs.slug);
    }
    return base;
  }, [customServices]);

  // Apply saved order (from Firestore) — unknown slugs fall to the end
  const SERVICES: string[] = useMemo(() => {
    const savedOrder = assets.serviceOrder || [];
    if (!savedOrder.length) return allSlugs;
    const known = new Set(allSlugs);
    const ordered: string[] = savedOrder.filter((s) => known.has(s));
    // Append any new slugs not yet in the saved order
    for (const s of allSlugs) {
      if (!ordered.includes(s)) ordered.push(s);
    }
    return ordered;
  }, [allSlugs, assets.serviceOrder]);

  // Generate slides metadata for AdminUploadModal
  const serviceSlides = useMemo(() => {
    return SERVICES.map((slug, index) => {
      const meta = allServiceMeta[slug];
      const rawImage = assets.serviceCovers?.[slug] || meta?.image || "";
      return {
        index,
        slug,
        label: meta?.title || slug,
        imageUrl: getOptimizedCloudinaryUrl(rawImage, "THUMBNAIL"),
      };
    });
  }, [SERVICES, allServiceMeta, assets.serviceCovers]);

  // Map services to CoverflowCarousel items preserving all Cloudinary logic inside and over the box
  const carouselItems: CoverflowCarouselItem[] = useMemo(() => {
    return SERVICES.map((slug) => {
      const meta = allServiceMeta[slug];
      const rawImage = assets.serviceCovers?.[slug] || meta?.image || "";
      const coverImage = getOptimizedCloudinaryUrl(rawImage, "CARD");

      return {
        id: slug,
        slug,
        title: meta?.title || slug,
        description: meta?.description || "",
        image: coverImage,
        alt: meta?.title || slug,
        content: ({ isActive }) => (
          <div
            className={`pointer-events-none absolute inset-0 p-4 sm:p-5 flex flex-col justify-end text-left transition-all duration-300 ${
              coverImage
                ? "bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/35 to-transparent"
                : "bg-gradient-to-b from-[#FAF9F6] to-[#F0EAE2] border border-[#AEAEAA]/40"
            }`}
          >
            {!coverImage && (
              <div className="mb-auto flex items-center justify-center pt-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#AEAEAA]/40 bg-white text-[#E85A0C] shadow-sm">
                  <Camera className="h-6 w-6 stroke-[1.5]" />
                </div>
              </div>
            )}

            <span
              className={`text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold mb-1 ${
                coverImage ? "text-[#FF9A00]" : "text-[#E85A0C]"
              }`}
            >
              Photography Collection
            </span>

            <h4
              className={`font-serif font-bold leading-tight text-base sm:text-lg lg:text-xl line-clamp-2 ${
                coverImage ? "text-[#FAF9F6] drop-shadow-md" : "text-[#292929]"
              }`}
            >
              {meta?.title || slug}
            </h4>

            {isActive ? (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="texture-orange-suede mt-2.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white shadow-sm w-fit pointer-events-auto"
              >
                <span>View Collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.div>
            ) : (
              <span
                className={`text-[9px] uppercase tracking-wider mt-1 ${
                  coverImage ? "text-zinc-200/80" : "text-[#5C5B57]"
                }`}
              >
                Tap to view
              </span>
            )}
          </div>
        ),
      };
    });
  }, [SERVICES, allServiceMeta, assets.serviceCovers]);

  // Current active service details
  const currentSlug = SERVICES[activeIndex] || SERVICES[0];
  const currentMeta = allServiceMeta[currentSlug] || {
    title: currentSlug,
    description: "",
    image: "",
  };

  const activeServiceForAdmin =
    editingServiceIndex !== null ? serviceSlides[editingServiceIndex] : null;

  // Responsive coverflow math parameters
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const responsiveSpacing = isMobile ? 165 : isTablet ? 195 : 230;
  const responsiveDepth = isMobile ? 140 : 180;

  return (
    <section
      id="services"
      className="texture-botanical relative z-20 overflow-hidden py-14 sm:py-20 lg:py-24 border-t border-[#AEAEAA]/30"
    >
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(232,90,12,0.03) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        {/* Section Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="min-w-0 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#AEAEAA]/40 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#E85A0C]">
              <span>Our Services</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#292929] sm:text-4xl lg:text-5xl">
              Crafted For Every Chapter
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#5C5B57] leading-relaxed">
              Timeless photography crafted with care. Explore our curated
              categories and tap any card to view its photo collection.
            </p>
          </div>

          {/* Header Controls: Admin Button */}
          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <button
                type="button"
                onClick={() => setEditingServiceIndex(activeIndex)}
                className="flex items-center gap-1.5 rounded-full border border-[#E85A0C]/40 bg-[#E85A0C] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#cf4e08] hover:scale-105 cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Admin: Change Covers</span>
              </button>
            )}
          </div>
        </div>

        {/* ────────────────────────────────────────────────────────── */}
        {/* ── 3D COVERFLOW CAROUSEL (DESKTOP & MOBILE VIEWS) ─────── */}
        {/* ────────────────────────────────────────────────────────── */}
        <div className="mt-10 sm:mt-14 w-full overflow-hidden">
          <CoverflowCarousel
            items={carouselItems}
            index={activeIndex}
            onIndexChange={setActiveIndex}
            onItemClick={(item) =>
              navigate(`/collections/${item.slug || item.id}`)
            }
            spacing={responsiveSpacing}
            depth={responsiveDepth}
            rotation={42}
            scaleStep={0.15}
            loop={true}
            autoplay={false}
            containerClassName="h-[360px] sm:h-[420px] lg:h-[460px]"
            cardClassName="w-[220px] sm:w-[260px] lg:w-[290px] h-[310px] sm:h-[370px] lg:h-[410px]"
          />
        </div>

        {/* ────────────────────────────────────────────────────────── */}
        {/* ── ACTIVE SERVICE SHOWCASE & ACTIONS (OVER/BELOW BOX) ─── */}
        {/* ────────────────────────────────────────────────────────── */}
        <div className="mt-8 sm:mt-10 mx-auto max-w-2xl px-4 text-center flex flex-col items-center">
          <motion.div
            key={currentSlug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#AEAEAA]/40 bg-white/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#E85A0C]">
              <span>{currentMeta.title}</span>
              <span className="text-[#AEAEAA]">•</span>
              <span className="text-[#5C5B57]">
                {activeIndex + 1} of {SERVICES.length}
              </span>
            </div>

            <p className="mt-3 text-sm sm:text-base text-[#5C5B57] leading-relaxed max-w-lg">
              {currentMeta.description}
            </p>
          </motion.div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/collections/${currentSlug}`}
              className="texture-orange-suede group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md cursor-pointer"
            >
              <span>View Collection</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setEditingServiceIndex(activeIndex)}
                className="inline-flex items-center gap-2 rounded-full border border-[#E85A0C]/40 bg-white px-4 py-2.5 text-xs font-semibold text-[#E85A0C] shadow-sm transition-all hover:bg-[#E85A0C] hover:text-white cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Change Cover</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Admin Upload Modal for Service Covers & Catalog Management */}
      {activeServiceForAdmin && (
        <AdminUploadModal
          isOpen={editingServiceIndex !== null}
          onClose={() => setEditingServiceIndex(null)}
          title={`Change "${activeServiceForAdmin.label}" Cover`}
          subtitle="Upload a replacement cover image for this service category via Cloudinary"
          currentImageUrl={activeServiceForAdmin.imageUrl}
          currentTitle={
            allServiceMeta[activeServiceForAdmin.slug]?.title ||
            activeServiceForAdmin.label
          }
          currentDescription={
            allServiceMeta[activeServiceForAdmin.slug]?.description || ""
          }
          slides={serviceSlides}
          currentSlideIndex={editingServiceIndex ?? 0}
          aspectRatioConstraint="portrait-only"
          onSelectSlide={(idx) => setEditingServiceIndex(idx)}
          onUploadSuccess={(url) =>
            updateServiceCover(activeServiceForAdmin.slug, url)
          }
          onResetToDefault={() =>
            resetAsset("serviceCovers", activeServiceForAdmin.slug)
          }
          onReorderSlides={updateServiceOrder}
          onCreateCatalog={async (service: CustomService) => {
            await addCustomService(service);
          }}
          onDeleteCatalog={async (slug: string) => {
            await removeCustomService(slug);
          }}
          customSlugs={customSlugs}
          onUpdateDescription={async (t, d) => {
            await updateServiceDescription(activeServiceForAdmin.slug, t, d);
          }}
          onDeleteCurrentCatalog={async () => {
            if (customSlugs.includes(activeServiceForAdmin.slug)) {
              await removeCustomService(activeServiceForAdmin.slug);
            } else {
              await removeServiceFromOrder(activeServiceForAdmin.slug);
            }
            setEditingServiceIndex(null);
          }}
          isCurrentCustom={customSlugs.includes(activeServiceForAdmin.slug)}
        />
      )}
    </section>
  );
}
