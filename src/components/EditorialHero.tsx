import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, useCallback } from "react";
import { Shield, Menu, X, ChevronLeft, ChevronRight, Camera, Play, Pause, Type } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { useSiteAssets, DEFAULT_HERO_SLIDES_TEXT } from "@/hooks/useSiteAssets";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { AdminUploadModal } from "./AdminUploadModal";
import { HeroTextEditModal } from "./HeroTextEditModal";

const HERO_SLIDES = [
  { desktopSrc: "", mobileSrc: "", alt: "Amul Photography showcase 1" },
  { desktopSrc: "", mobileSrc: "", alt: "Amul Photography showcase 2" },
  { desktopSrc: "", mobileSrc: "", alt: "Amul Photography showcase 3" },
  { desktopSrc: "", mobileSrc: "", alt: "Amul Photography showcase 4" },
];

const SLIDE_DURATION = 5000;

const SUBTEXT = BUSINESS_CONFIG.subTagline;

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
];

function useTypewriter(text: string, speed = 24) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        setDone(true);
        window.clearInterval(timer);
      }
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, speed]);

  return { displayed, done };
}

function CaptureYourHeadline({
  text,
  slideKey,
  hasImage,
}: {
  text: string;
  slideKey: number;
  hasImage: boolean;
}) {
  return (
    <motion.h1
      key={`headline-top-${slideKey}-${text}`}
      className={`text-left font-serif text-[clamp(2.25rem,8.5vw,5.25rem)] font-medium leading-[0.98] tracking-tight ${
        hasImage
          ? "text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]"
          : "text-[#292929]"
      }`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {text}
    </motion.h1>
  );
}

function MemoriesHeadline({
  text,
  slideKey,
  hasImage,
}: {
  text: string;
  slideKey: number;
  hasImage: boolean;
}) {
  return (
    <motion.span
      key={`headline-bot-${slideKey}-${text}`}
      className={`text-left font-serif text-[clamp(2rem,7.5vw,4.5rem)] font-normal leading-[0.95] tracking-tight inline-block ${
        hasImage
          ? "text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]"
          : "text-[#E85A0C]"
      }`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {text}
    </motion.span>
  );
}

function TypewriterBlock({
  subtext,
  headlineBottom,
  slideKey,
  hasImage,
}: {
  subtext: string;
  headlineBottom: string;
  slideKey: number;
  hasImage: boolean;
}) {
  const { displayed, done } = useTypewriter(subtext, 24);

  return (
    <div className="mt-4 flex flex-col gap-4 sm:mt-6 md:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-12 text-left">
      <p
        className={`max-w-full text-sm leading-relaxed sm:max-w-md sm:text-base ${
          hasImage
            ? "text-zinc-100 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]"
            : "text-[#5C5B57]"
        }`}
      >
        {displayed}
        <span
          className={`ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] ${
            hasImage ? "bg-zinc-200" : "bg-[#E85A0C]"
          } ${done ? "animate-blink" : ""}`}
          aria-hidden="true"
        />
      </p>
      <div className="pt-0.5 lg:pt-[0.15em] text-left">
        <MemoriesHeadline text={headlineBottom} slideKey={slideKey} hasImage={hasImage} />
      </div>
    </div>
  );
}

/* ── Navbar Logo Triple-Click Admin Gate ── */
function BrandLogoAdminTrigger() {
  const { isAdmin, login, logout } = useAdmin();
  const clickCountRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogoClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();

      if (isAdmin) {
        clickCountRef.current += 1;
        if (timerRef.current) window.clearTimeout(timerRef.current);
        if (clickCountRef.current >= 3) {
          clickCountRef.current = 0;
          logout();
        } else {
          timerRef.current = window.setTimeout(() => {
            clickCountRef.current = 0;
          }, 1500);
        }
        return;
      }

      clickCountRef.current += 1;

      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }

      if (clickCountRef.current >= 3) {
        clickCountRef.current = 0;
        setShowPasswordInput(true);
      } else {
        timerRef.current = window.setTimeout(() => {
          clickCountRef.current = 0;
        }, 1500);
      }
    },
    [isAdmin, logout]
  );

  const handlePasswordSubmit = () => {
    const success = login(password);
    if (success) {
      setShowPasswordInput(false);
      setPassword("");
    } else {
      alert("Wrong password!");
      setPassword("");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleLogoClick}
        className="relative flex items-center gap-2.5 sm:gap-3 shrink-0 group cursor-pointer focus:outline-none select-none"
        title={isAdmin ? "Admin active — triple-click logo to logout" : BUSINESS_CONFIG.businessName}
      >
        <div className="relative">
          <img
            src={BUSINESS_CONFIG.logoPath}
            alt={`${BUSINESS_CONFIG.businessName} Logo`}
            className="h-10 w-auto sm:h-12 lg:h-13 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
            draggable={false}
          />
          {isAdmin && (
            <span
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#E85A0C] ring-2 ring-[#FAF9F6]"
              aria-label="Admin mode active"
            />
          )}
        </div>
        <span className="font-serif text-sm sm:text-base lg:text-lg font-bold tracking-wider text-[#292929] uppercase whitespace-nowrap">
          {BUSINESS_CONFIG.businessName}
        </span>
      </button>

      {/* Password modal */}
      <AnimatePresence>
        {showPasswordInput && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setShowPasswordInput(false);
              setPassword("");
            }}
          >
            <motion.div
              className="mx-4 w-full max-w-sm rounded-2xl bg-[#FAF9F6] border border-[#AEAEAA]/50 p-8 shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center gap-3">
                <Shield className="h-5 w-5 text-[#E85A0C]" />
                <h3 className="font-serif text-xl font-bold text-[#292929]">
                  {BUSINESS_CONFIG.businessName} Admin
                </h3>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handlePasswordSubmit()}
                placeholder="Enter admin password"
                className="w-full rounded-lg border border-[#AEAEAA]/60 bg-white px-4 py-3 text-sm text-[#292929] placeholder:text-[#5C5B57] focus:border-[#E85A0C] focus:outline-none focus:ring-1 focus:ring-[#E85A0C]"
                autoFocus
              />
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordInput(false);
                    setPassword("");
                  }}
                  className="flex-1 rounded-lg border border-[#AEAEAA]/60 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#5C5B57] transition-colors hover:bg-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handlePasswordSubmit}
                  className="flex-1 rounded-lg bg-[#E85A0C] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#cf4e08] cursor-pointer"
                >
                  Unlock
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function EditorialHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [editSlideIndex, setEditSlideIndex] = useState(0);
  const [slideModalOpen, setSlideModalOpen] = useState(false);
  const [textModalOpen, setTextModalOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const { isAdmin } = useAdmin();
  const { assets, updateHeroSlide, updateHeroSlideText, resetHeroSlideText, resetAsset } =
    useSiteAssets();

  // Auto-advance slideshow
  useEffect(() => {
    if (slideModalOpen || textModalOpen || isPaused) return;

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [slideModalOpen, textModalOpen, isPaused]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleOpenSlideModal = (slideIndex?: number) => {
    const target = slideIndex !== undefined ? slideIndex : currentSlide;
    setEditSlideIndex(target);
    setCurrentSlide(target);
    setSlideModalOpen(true);
  };

  const handleSelectSlideInModal = (index: number) => {
    setEditSlideIndex(index);
    setCurrentSlide(index);
  };

  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const rawDesktopSrc = assets.heroSlides?.[currentSlide] || "";
  const rawMobileSrc =
    assets.heroSlidesMobile?.[currentSlide] || assets.heroSlides?.[currentSlide] || "";
  const activeDesktopSrc = rawDesktopSrc
    ? getOptimizedCloudinaryUrl(rawDesktopSrc, "FULLSCREEN")
    : "";
  const activeMobileSrc = rawMobileSrc
    ? getOptimizedCloudinaryUrl(rawMobileSrc, { width: 768 })
    : "";
  const hasActiveImage = Boolean(activeDesktopSrc || activeMobileSrc);

  // Compute active text for current slide
  const currentSlideText =
    assets.heroSlidesText?.[currentSlide] ||
    DEFAULT_HERO_SLIDES_TEXT[currentSlide] ||
    DEFAULT_HERO_SLIDES_TEXT[0];

  const headlineTop = currentSlideText.headlineTop || "Every Frame,";
  const headlineBottom = currentSlideText.headlineBottom || "A Forever Memory";
  const subtext = currentSlideText.subtext || SUBTEXT;

  const [isMobileScreen, setIsMobileScreen] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      setIsMobileScreen(window.innerWidth < 640);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const heroSlideItems = HERO_SLIDES.map((_slide, idx) => ({
    index: idx,
    slug: `slide_${idx + 1}`,
    label: `Slide ${idx + 1}`,
    imageUrl: getOptimizedCloudinaryUrl(
      isMobileScreen
        ? assets.heroSlidesMobile?.[idx] || assets.heroSlides?.[idx] || ""
        : assets.heroSlides?.[idx] || "",
      "THUMBNAIL"
    ),
  }));

  const editingSlideImg = isMobileScreen
    ? assets.heroSlidesMobile?.[editSlideIndex] || assets.heroSlides?.[editSlideIndex] || ""
    : assets.heroSlides?.[editSlideIndex] || "";

  return (
    <section
      id="home"
      className={`relative min-h-[100dvh] overflow-hidden ${
        hasActiveImage ? "bg-[#292929]" : "texture-crushed-paper"
      }`}
    >
      {/* Subtle studio illumination glow on empty-media white texture hero */}
      {!hasActiveImage && (
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at top center, rgba(232, 90, 12, 0.05) 0%, transparent 65%)",
          }}
        />
      )}

      {/* ── Auto-sliding Background Carousel when images are uploaded ── */}
      {hasActiveImage && (
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            className="absolute inset-0 z-0 h-full w-full"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <picture className="absolute inset-0 block h-full w-full">
              {activeMobileSrc && (
                <source media="(max-width: 639px)" srcSet={activeMobileSrc} />
              )}
              <img
                src={activeDesktopSrc || activeMobileSrc}
                alt={HERO_SLIDES[currentSlide]?.alt ?? "Amul Photography showcase"}
                className="h-full w-full object-cover object-center"
                draggable={false}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Admin Change Hero Slide Toolbar */}
      {isAdmin && (
        <div className="absolute top-20 right-3 sm:right-8 z-40 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#AEAEAA]/40 bg-[#FAF9F6]/95 p-1.5 sm:p-2 text-[#292929] shadow-xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0EAE2] text-[#292929] hover:bg-[#E85A0C] hover:text-white transition-colors cursor-pointer"
            title={isPaused ? "Resume auto slideshow" : "Pause slideshow to edit"}
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Pause className="h-3.5 w-3.5 fill-current" />
            )}
          </button>

          <div className="flex items-center gap-1">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleOpenSlideModal(idx)}
                className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  currentSlide === idx
                    ? "bg-[#E85A0C] text-white shadow-sm"
                    : "bg-[#F0EAE2] text-[#292929] hover:bg-[#E85A0C]/15"
                }`}
                title={`Select and Change Slide ${idx + 1} Image (${isMobileScreen ? "Portrait" : "Landscape"})`}
              >
                <span>Slide {idx + 1}</span>
                <Camera className="h-2.5 w-2.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPaused(true);
              setTextModalOpen(true);
            }}
            className="flex items-center gap-1 rounded-lg border border-[#AEAEAA]/50 bg-white px-3 py-1 text-[11px] font-bold text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C] transition-all cursor-pointer ml-1"
            title="Customize text/headline for each slide"
          >
            <Type className="h-3 w-3" />
            <span>Edit Text</span>
          </button>
        </div>
      )}

      {/* Admin Upload Modal for Hero */}
      <AdminUploadModal
        isOpen={slideModalOpen}
        onClose={() => setSlideModalOpen(false)}
        title={`Change Hero Slide ${editSlideIndex + 1} (${isMobileScreen ? "Mobile Portrait" : "Desktop Landscape"})`}
        subtitle={
          isMobileScreen
            ? "Mobile View: Upload a vertical (portrait) photo (Height > Width)."
            : "Desktop View: Upload a horizontal (landscape) photo (Width > Height)."
        }
        currentImageUrl={editingSlideImg}
        slides={heroSlideItems}
        currentSlideIndex={editSlideIndex}
        aspectRatioConstraint={isMobileScreen ? "portrait-only" : "landscape-only"}
        onSelectSlide={handleSelectSlideInModal}
        onUploadSuccess={(url) => updateHeroSlide(editSlideIndex, url, isMobileScreen)}
        onResetToDefault={() => resetAsset("heroSlides", editSlideIndex)}
      />

      {/* Hero Slide Text Customization Modal */}
      <HeroTextEditModal
        isOpen={textModalOpen}
        onClose={() => setTextModalOpen(false)}
        currentSlideIndex={currentSlide}
        slidesCount={HERO_SLIDES.length}
        slidesText={assets.heroSlidesText}
        defaultSlidesText={DEFAULT_HERO_SLIDES_TEXT}
        onSelectSlide={(idx) => setCurrentSlide(idx)}
        onSave={(idx, text) => updateHeroSlideText(idx, text)}
        onReset={(idx) => resetHeroSlideText(idx)}
      />

      {/* Subtle scrim only when hero photography is present */}
      {hasActiveImage && (
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/75 via-black/30 to-black/15 sm:from-black/50 sm:via-black/20 sm:to-black/10"
          aria-hidden="true"
        />
      )}

      {/* Floating Side Arrow Controls for Hero Carousel */}
      <button
        type="button"
        onClick={handlePrevSlide}
        className={`pointer-events-auto absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer ${
          hasActiveImage
            ? "border-white/25 bg-black/35 text-white hover:bg-[#E85A0C]"
            : "border-[#AEAEAA]/50 bg-[#FAF9F6]/85 text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
        }`}
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button
        type="button"
        onClick={handleNextSlide}
        className={`pointer-events-auto absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer ${
          hasActiveImage
            ? "border-white/25 bg-black/35 text-white hover:bg-[#E85A0C]"
            : "border-[#AEAEAA]/50 bg-[#FAF9F6]/85 text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
        }`}
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        {/* ── Sticky Soft Paper Luxury Navbar ── */}
        <header className="sticky top-0 z-50 border-b border-[#AEAEAA]/30 bg-[#FAF9F6]/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] backdrop-blur-md">
          <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-8 sm:py-2.5 lg:px-14">
            <div className="flex items-center gap-3">
              <BrandLogoAdminTrigger />
            </div>

            {/* Desktop nav links */}
            <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.15em] text-[#292929] md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative py-1 transition-colors hover:text-[#E85A0C] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#E85A0C] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop: Enquire Now CTA */}
            <div className="hidden items-center gap-3 md:flex">
              <a
                href="#contact"
                className="texture-orange-suede shrink-0 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                Enquire Now
              </a>
            </div>

            {/* Mobile: Hamburger toggle */}
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#AEAEAA]/50 bg-white text-[#292929] md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-[#292929]" />
              ) : (
                <Menu className="h-5 w-5 text-[#292929]" />
              )}
            </button>
          </div>

          {/* Mobile slide-down menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-t border-[#AEAEAA]/30 bg-[#FAF9F6] text-[#292929] md:hidden"
              >
                <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#292929] transition-colors hover:bg-[#F0EAE2] hover:text-[#E85A0C]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#contact"
                    className="texture-orange-suede mt-2 rounded-full px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-white shadow-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Enquire Now
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* ── Main Hero Content ── */}
        <div className="flex flex-1 flex-col justify-center py-14 sm:py-20 lg:px-14 lg:py-24 px-4 sm:px-8">
          <div className="mx-auto w-full max-w-7xl text-left">
            <CaptureYourHeadline
              text={headlineTop}
              slideKey={currentSlide}
              hasImage={hasActiveImage}
            />
            <TypewriterBlock
              subtext={subtext}
              headlineBottom={headlineBottom}
              slideKey={currentSlide}
              hasImage={hasActiveImage}
            />

            {/* Primary Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#gallery"
                className={`rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:-translate-y-0.5 ${
                  hasActiveImage
                    ? "border-white/50 bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-[#292929]"
                    : "border-[#292929]/30 bg-white text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
                }`}
              >
                Explore Our Work
              </a>
              <a
                href="#contact"
                className="texture-orange-suede rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                Enquire Now
              </a>
            </div>

            {/* Subtle empty-media editorial note when no hero images are uploaded yet */}
            {!hasActiveImage && (
              <div className="mt-8 inline-flex items-center gap-2.5 rounded-xl border border-dashed border-[#AEAEAA]/60 bg-white/70 px-4 py-2.5 text-xs text-[#5C5B57]">
                <Camera className="h-4 w-4 text-[#E85A0C]" />
                <span>
                  {isAdmin
                    ? "Admin: Use Slide 1–4 controls above to upload Amul Photography hero visuals."
                    : "Curated Amul Photography portfolio visuals coming soon."}
                </span>
              </div>
            )}
          </div>
        </div>

        <footer className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 pb-6 sm:px-8 lg:px-14">
          {/* Slide indicators */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrevSlide}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all hover:scale-110 active:scale-95 sm:h-8 sm:w-8 cursor-pointer ${
                hasActiveImage
                  ? "border-white/30 bg-black/35 text-white hover:bg-white hover:text-[#292929]"
                  : "border-[#AEAEAA]/50 bg-white/80 text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
              }`}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    i === currentSlide
                      ? hasActiveImage
                        ? "w-8 bg-white"
                        : "w-8 bg-[#E85A0C]"
                      : hasActiveImage
                      ? "w-3 bg-white/40 hover:bg-white/60"
                      : "w-3 bg-[#AEAEAA]/60 hover:bg-[#AEAEAA]"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNextSlide}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all hover:scale-110 active:scale-95 sm:h-8 sm:w-8 cursor-pointer ${
                hasActiveImage
                  ? "border-white/30 bg-black/35 text-white hover:bg-[#E85A0C]"
                  : "border-[#AEAEAA]/50 bg-white/80 text-[#292929] hover:border-[#E85A0C] hover:text-[#E85A0C]"
              }`}
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div
              className={`text-[10px] leading-relaxed sm:text-[11px] ${
                hasActiveImage ? "text-zinc-200" : "text-[#5C5B57]"
              }`}
            >
              <p>{today}</p>
              <p className={hasActiveImage ? "mt-0.5 text-white" : "mt-0.5 text-[#292929] font-medium"}>
                {BUSINESS_CONFIG.businessName} &middot; {BUSINESS_CONFIG.ownerName}
              </p>
            </div>
            <a
              href={BUSINESS_CONFIG.instagramHref}
              target="_blank"
              rel="noreferrer"
              className={`text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                hasActiveImage
                  ? "text-white hover:text-[#FF9A00]"
                  : "text-[#292929] hover:text-[#E85A0C]"
              }`}
            >
              {BUSINESS_CONFIG.instagramHandle}
            </a>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>
    </section>
  );
}
