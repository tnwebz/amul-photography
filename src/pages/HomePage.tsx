import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { EditorialHero } from '@/components/EditorialHero';
import { FaqSection, HOMEPAGE_FAQS } from '@/components/FaqSection';
import { GallerySection } from '@/components/GallerySection';
import { InstagramSection } from '@/components/InstagramSection';
import { LocationSection } from '@/components/LocationSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ShootSection } from '@/components/ShootSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { Footer } from '@/components/Footer';
import { SeoHead } from '@/components/SeoHead';

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Amul Photography | Photography Studio in Agaram, Arcot"
        description="Amul Photography in Agaram, near Arcot, captures your special moments through professional photography. Explore our portfolio and contact Pasupathi for enquiries."
        path="/"
        jsonLd={{
          '@type': 'FAQPage',
          mainEntity: HOMEPAGE_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />
      <EditorialHero />
      <AboutSection />
      <ServicesSection />
      <ShootSection />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
      <InstagramSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </>
  );
}
