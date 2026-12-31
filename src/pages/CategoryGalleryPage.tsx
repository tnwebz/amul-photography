import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ImageGallery } from '@/components/ImageGallery';
import { SERVICE_META, type ServiceSlug } from '@/data/gallery';
import { useAdmin } from '@/hooks/useAdmin';
import { useGallery } from '@/hooks/useGallery';
import { useSiteAssets } from '@/hooks/useSiteAssets';
import { CloudinaryUpload } from '@/components/CloudinaryUpload';
import { SeoHead } from '@/components/SeoHead';
import { Footer } from '@/components/Footer';
import { BUSINESS_CONFIG } from '@/config/businessConfig';

const SLUGS: ServiceSlug[] = [
  'birthday', 'hindu_wedding', 'christian_wedding', 'naming_ceremony',
  'engagement', 'housewarming', 'puberty', 'aldhi',
  'reception', 'bangle_ceremony', 'salangai_poojai', 'maternity',
  'model_shoot', 'gift_items', 'outdoor', 'candid', 'events', 'others', 'candid_videos', 'drone_videos', 'drone_shorts'
];

export function CategoryGalleryPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentSlug = slug || 'outdoor';
  const { assets } = useSiteAssets();
  const { isAdmin } = useAdmin();

  // Resolve metadata: checks admin overrides, custom services, built-in metadata, and fallback formatting
  const meta = useMemo(() => {
    const custom = assets.customServices?.find((s) => s.slug === currentSlug);
    const override = assets.serviceDescriptions?.[currentSlug];
    const base = SLUGS.includes(currentSlug as ServiceSlug)
      ? SERVICE_META[currentSlug as ServiceSlug]
      : undefined;

    const title =
      override?.title ||
      custom?.title ||
      base?.title ||
      currentSlug.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    const description =
      override?.description ||
      custom?.description ||
      base?.description ||
      'Explore our curated photo collection.';

    return { title, description };
  }, [currentSlug, assets.customServices, assets.serviceDescriptions]);

  const { images, loading, addImages, removeImage } = useGallery(currentSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/+$/, '');

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#FAF9F6]">
      <SeoHead
        title={`${meta.title} | ${BUSINESS_CONFIG.businessName} (${BUSINESS_CONFIG.city}, ${BUSINESS_CONFIG.nearbyTown})`}
        description={`${meta.description} Explore ${meta.title} by ${BUSINESS_CONFIG.businessName} in ${BUSINESS_CONFIG.locationLabel}.`}
        path={`/collections/${currentSlug}`}
        jsonLd={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: meta.title, item: `${baseUrl}/collections/${currentSlug}` },
          ],
        }}
      />
      <header className="sticky top-0 z-40 border-b border-[#AEAEAA]/30 bg-[#FAF9F6]/95 text-[#292929] px-4 py-3 backdrop-blur sm:px-8 sm:py-4 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Link
            to="/"
            className="shrink-0 rounded-full border border-[#AEAEAA]/50 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#292929] transition-all hover:border-[#E85A0C] hover:text-[#E85A0C] sm:text-xs sm:tracking-[0.2em]"
          >
            ← Back to Home
          </Link>
          <h1 className="truncate text-center font-serif text-lg font-bold text-[#292929] sm:text-2xl">
            {meta.title}
          </h1>
          <span className="w-12 shrink-0 sm:w-20" />
        </div>
      </header>

      <div className="px-4 pb-4 pt-8 text-center sm:px-8 sm:pt-10">
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#5C5B57] sm:text-base">
          {meta.description}
        </p>
      </div>

      {isAdmin && (
        <div className="mx-auto mt-4 max-w-lg px-4">
          <CloudinaryUpload onUploadSuccess={addImages} />
        </div>
      )}

      <div className="flex-1">
        <ImageGallery images={images} loading={loading} isAdmin={isAdmin} onDelete={removeImage} />
      </div>
      <Footer />
    </div>
  );
}
