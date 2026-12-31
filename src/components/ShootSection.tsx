import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { useAdmin } from '@/hooks/useAdmin';
import { useSiteAssets } from '@/hooks/useSiteAssets';
import { getOptimizedCloudinaryUrl } from '@/lib/cloudinary';
import { BUSINESS_CONFIG } from '@/config/businessConfig';
import { AdminUploadModal } from './AdminUploadModal';

export function ShootSection() {
  const { isAdmin } = useAdmin();
  const { assets, updateShootBackground, resetAsset } = useSiteAssets();
  const [modalOpen, setModalOpen] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);

  useEffect(() => {
    const check = () => setIsMobileScreen(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const rawDesktopBg = assets.shootBackground || '';
  const rawMobileBg = assets.shootBackgroundMobile || assets.shootBackground || '';
  const activeDesktopBg = rawDesktopBg
    ? getOptimizedCloudinaryUrl(rawDesktopBg, 'FULLSCREEN')
    : '';
  const activeMobileBg = rawMobileBg
    ? getOptimizedCloudinaryUrl(rawMobileBg, { width: 768 })
    : '';
  const hasImage = Boolean(activeDesktopBg || activeMobileBg);

  return (
    <section
      className={`relative flex min-h-[75vh] w-full items-center overflow-hidden py-24 sm:py-36 lg:py-44 border-t border-[#AEAEAA]/30 ${
        hasImage ? 'bg-[#292929]' : 'texture-pearl-silk'
      }`}
    >
      {/* Background Image when uploaded via Admin */}
      {hasImage ? (
        <div className="absolute inset-0">
          <picture className="absolute inset-0 block h-full w-full">
            {activeMobileBg && <source media="(max-width: 639px)" srcSet={activeMobileBg} />}
            <img
              src={activeDesktopBg || activeMobileBg}
              alt="Let's capture your story"
              className="h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent sm:bg-gradient-to-r sm:from-black/65 sm:via-black/25 sm:to-transparent pointer-events-none" />
        </div>
      ) : (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 40%, rgba(232, 90, 12, 0.05) 0%, transparent 65%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Admin Change Background Button */}
      {isAdmin && (
        <div className="absolute top-6 right-6 z-30">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 rounded-full border border-[#AEAEAA]/50 bg-[#FAF9F6]/95 px-4 py-2 text-xs font-semibold text-[#292929] shadow-md backdrop-blur-md transition-all hover:border-[#E85A0C] hover:text-[#E85A0C] hover:scale-105 cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5 text-[#E85A0C]" />
            <span>
              Admin: {hasImage ? 'Change' : 'Upload'} Background (
              {isMobileScreen ? 'Mobile Portrait' : 'Desktop Landscape'})
            </span>
          </button>
        </div>
      )}

      {/* Admin Upload Modal */}
      <AdminUploadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Change Showcase Background (${isMobileScreen ? 'Mobile Portrait' : 'Desktop Landscape'})`}
        subtitle={
          isMobileScreen
            ? 'Mobile View: Upload a vertical (portrait: Height > Width) photo for mobile.'
            : 'Desktop View: Upload a horizontal (landscape: Width > Height) photo for desktop.'
        }
        currentImageUrl={isMobileScreen ? activeMobileBg : activeDesktopBg}
        aspectRatioConstraint={isMobileScreen ? 'portrait-only' : 'landscape-only'}
        onUploadSuccess={(url) => updateShootBackground(url, isMobileScreen)}
        onResetToDefault={() => resetAsset('shootBackground')}
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-12 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md lg:max-w-xl"
        >
          <span
            className={`inline-block text-xs font-semibold uppercase tracking-[0.25em] ${
              hasImage ? 'text-[#FF9A00]' : 'text-[#E85A0C]'
            }`}
          >
            {BUSINESS_CONFIG.businessName}
          </span>

          <h2
            className={`mt-3 font-serif text-4xl font-semibold leading-[1.12] sm:text-5xl lg:text-6xl ${
              hasImage
                ? 'text-[#FAF9F6] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]'
                : 'text-[#292929]'
            }`}
          >
            Let&apos;s Capture
            <br />
            Your Story
          </h2>

          <p
            className={`mt-4 text-base leading-relaxed sm:mt-6 sm:text-lg ${
              hasImage
                ? 'text-[#FAF9F6]/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]'
                : 'text-[#5C5B57]'
            }`}
          >
            {BUSINESS_CONFIG.subTagline}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="texture-orange-suede inline-block rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 sm:text-sm"
            >
              Enquire Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
