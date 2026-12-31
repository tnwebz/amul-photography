import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { IntroLoader } from '@/components/IntroLoader';

// Route-level code splitting: Gallery & location pages are only loaded when visited
const CategoryGalleryPage = lazy(() =>
  import('@/pages/CategoryGalleryPage').then((m) => ({ default: m.CategoryGalleryPage }))
);
const LocationsIndexPage = lazy(() =>
  import('@/pages/LocationsIndexPage').then((m) => ({ default: m.LocationsIndexPage }))
);
const LocationDetailPage = lazy(() =>
  import('@/pages/LocationDetailPage').then((m) => ({ default: m.LocationDetailPage }))
);

function App() {
  return (
    <BrowserRouter>
      <IntroLoader />
      <FloatingWhatsApp />
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E85A0C] border-t-transparent" />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/:slug" element={<CategoryGalleryPage />} />
          <Route path="/locations" element={<LocationsIndexPage />} />
          <Route path="/locations/:slug" element={<LocationDetailPage />} />
          {/* Catch-all route to redirect any unknown paths to the home page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
