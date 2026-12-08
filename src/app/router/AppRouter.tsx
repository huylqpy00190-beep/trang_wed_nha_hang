import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TrattoriaLayout } from '../../trattoria/components/TrattoriaLayout';
import { PlatformTemplateWrapper } from '../layouts/PlatformTemplateWrapper';
import { TEMPLATE_ROUTE_DEFINITIONS } from './templateRoutesConfig';

// 1. New 14-Template Platform Gallery & Responsive Preview
const GalleryPage = lazy(() =>
  import('../../gallery/GalleryPage/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const TemplatePreview = lazy(() =>
  import('../../gallery/TemplatePreview/TemplatePreview').then((m) => ({
    default: m.TemplatePreview,
  }))
);

// 2. Preserved Legacy 10 Flagship Trattoria Pages (Rule 3 — Zero Breakage)
const HomePage = lazy(() =>
  import('../../trattoria/pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const MenuPage = lazy(() =>
  import('../../trattoria/pages/MenuPage').then((m) => ({ default: m.MenuPage }))
);
const FoodDetailPage = lazy(() =>
  import('../../trattoria/pages/FoodDetailPage').then((m) => ({ default: m.FoodDetailPage }))
);
const BookingPage = lazy(() =>
  import('../../trattoria/pages/BookingPage').then((m) => ({ default: m.BookingPage }))
);
const CartPage = lazy(() =>
  import('../../trattoria/pages/CartPage').then((m) => ({ default: m.CartPage }))
);
const CheckoutPage = lazy(() =>
  import('../../trattoria/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const AboutPage = lazy(() =>
  import('../../trattoria/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const PromotionPage = lazy(() =>
  import('../../trattoria/pages/PromotionPage').then((m) => ({ default: m.PromotionPage }))
);
const ContactPage = lazy(() =>
  import('../../trattoria/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AccountPage = lazy(() =>
  import('../../trattoria/pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);

// 3. Preserved Legacy Design Gallery & 13 Standalone Concept Demos (Rule 3 — Zero Breakage)
const DesignGalleryPage = lazy(() =>
  import('../../pages/DesignGalleryPage').then((m) => ({ default: m.DesignGalleryPage }))
);
const LuxuryFineDiningPage = lazy(() =>
  import('../../concepts/01-luxury-fine-dining/LuxuryFineDiningPage').then((m) => ({
    default: m.LuxuryFineDiningPage,
  }))
);
const ModernMinimalistPage = lazy(() =>
  import('../../concepts/02-modern-minimalist/ModernMinimalistPage').then((m) => ({
    default: m.ModernMinimalistPage,
  }))
);
const StreetFoodPage = lazy(() =>
  import('../../concepts/03-street-food/StreetFoodPage').then((m) => ({
    default: m.StreetFoodPage,
  }))
);
const JapaneseKoreanPage = lazy(() =>
  import('../../concepts/04-japanese-korean/JapaneseKoreanPage').then((m) => ({
    default: m.JapaneseKoreanPage,
  }))
);
const SeafoodRestaurantPage = lazy(() =>
  import('../../concepts/05-seafood-restaurant/SeafoodRestaurantPage').then((m) => ({
    default: m.SeafoodRestaurantPage,
  }))
);
const ItalianRestaurantPage = lazy(() =>
  import('../../concepts/06-italian-restaurant/ItalianRestaurantPage').then((m) => ({
    default: m.ItalianRestaurantPage,
  }))
);
const TropicalGardenPage = lazy(() =>
  import('../../concepts/07-tropical-garden/TropicalGardenPage').then((m) => ({
    default: m.TropicalGardenPage,
  }))
);
const VietnameseHeritagePage = lazy(() =>
  import('../../concepts/08-vietnamese-heritage/VietnameseHeritagePage').then((m) => ({
    default: m.VietnameseHeritagePage,
  }))
);
const FrenchBistroPage = lazy(() =>
  import('../../concepts/09-french-bistro/FrenchBistroPage').then((m) => ({
    default: m.FrenchBistroPage,
  }))
);
const ArtisanSteakhousePage = lazy(() =>
  import('../../concepts/10-artisan-steakhouse/ArtisanSteakhousePage').then((m) => ({
    default: m.ArtisanSteakhousePage,
  }))
);
const CantoneseDimsumPage = lazy(() =>
  import('../../concepts/11-cantonese-dimsum/CantoneseDimsumPage').then((m) => ({
    default: m.CantoneseDimsumPage,
  }))
);
const ArtisanHotpotPage = lazy(() =>
  import('../../concepts/12-artisan-hotpot/ArtisanHotpotPage').then((m) => ({
    default: m.ArtisanHotpotPage,
  }))
);
const RooftopTapasLoungePage = lazy(() =>
  import('../../concepts/13-rooftop-tapas-lounge/RooftopTapasLoungePage').then((m) => ({
    default: m.RooftopTapasLoungePage,
  }))
);

const PageLoadingFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      background: '#080a0f',
      color: '#fde68a',
      fontFamily: "'Plus Jakarta Sans', 'Be Vietnam Pro', sans-serif",
      fontSize: 14,
      fontWeight: 600,
    }}
  >
    <div
      aria-hidden="true"
      style={{
        width: 36,
        height: 36,
        borderRadius: '50%',
        border: '2.5px solid rgba(229, 184, 75, 0.22)',
        borderTopColor: '#e5b84b',
        animation: 'spin 0.8s linear infinite',
      }}
    />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <span>Đang tải không gian nhà hàng...</span>
  </div>
);

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoadingFallback />}>
        <Routes>
          {/* 1. RESTAURANT TEMPLATE GALLERY (14 WEBSITES) & RESPONSIVE PREVIEW */}
          <Route path="/" element={<GalleryPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/preview/:templateId" element={<TemplatePreview />} />

          {/* 2. 14 INDEPENDENT RESTAURANT WEBSITE ROUTES (/templates/:slug/*) */}
          {TEMPLATE_ROUTE_DEFINITIONS.map(({ id, path, Component }) => (
            <Route
              key={id}
              path={path}
              element={
                <PlatformTemplateWrapper templateId={id}>
                  <Component />
                </PlatformTemplateWrapper>
              }
            />
          ))}

          {/* 3. PRESERVED LEGACY GALLERY & 10-PAGE TRATTORIA SYSTEM (QUY TẮC 3) */}
          <Route path="/legacy-gallery" element={<DesignGalleryPage />} />
          <Route element={<TrattoriaLayout />}>
            <Route path="/trang-chu" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:slug" element={<FoodDetailPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/promotions" element={<PromotionPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/account" element={<AccountPage />} />
          </Route>

          {/* 4. PRESERVED 13 STANDALONE HOMEPAGE DEMOS (QUY TẮC 3) */}
          <Route path="/demos/01-luxury-fine-dining" element={<LuxuryFineDiningPage />} />
          <Route path="/demos/02-modern-minimalist" element={<ModernMinimalistPage />} />
          <Route path="/demos/03-street-food" element={<StreetFoodPage />} />
          <Route path="/demos/04-japanese-korean" element={<JapaneseKoreanPage />} />
          <Route path="/demos/05-seafood-restaurant" element={<SeafoodRestaurantPage />} />
          <Route path="/demos/06-italian-restaurant" element={<ItalianRestaurantPage />} />
          <Route path="/demos/07-tropical-garden" element={<TropicalGardenPage />} />
          <Route path="/demos/08-vietnamese-heritage" element={<VietnameseHeritagePage />} />
          <Route path="/demos/09-french-bistro" element={<FrenchBistroPage />} />
          <Route path="/demos/10-artisan-steakhouse" element={<ArtisanSteakhousePage />} />
          <Route path="/demos/11-mexican-fiesta" element={<CantoneseDimsumPage />} />
          <Route
            path="/demos/11-cantonese-dimsum"
            element={<Navigate to="/demos/11-mexican-fiesta" replace />}
          />
          <Route path="/demos/12-artisan-hotpot" element={<ArtisanHotpotPage />} />
          <Route path="/demos/13-rooftop-tapas-lounge" element={<RooftopTapasLoungePage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
