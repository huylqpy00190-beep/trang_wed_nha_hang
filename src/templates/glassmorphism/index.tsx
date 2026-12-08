import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/glassmorphismCatalog';
import { GlassmorphismLayout } from './layout/GlassmorphismLayout';
import {
  GlassmorphismAccountView,
  GlassmorphismBookingSection,
  GlassmorphismCartCheckoutView,
  GlassmorphismDishDetailView,
  GlassmorphismHomeView,
  GlassmorphismMenuSection,
  GlassmorphismPromotionsSection,
  GlassmorphismReviewsAndContactSection,
} from './pages/GlassmorphismPages';

export const GlassmorphismWebsiteEntry: React.FC = () => {
  return (
    <GlassmorphismLayout>
      <Routes>
        <Route index element={<GlassmorphismHomeView />} />
        <Route path="menu" element={<GlassmorphismMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<GlassmorphismDishDetailView />} />
        <Route path="booking" element={<GlassmorphismBookingSection />} />
        <Route path="cart" element={<GlassmorphismCartCheckoutView />} />
        <Route path="checkout" element={<GlassmorphismCartCheckoutView />} />
        <Route path="promotions" element={<GlassmorphismPromotionsSection />} />
        <Route path="reviews" element={<GlassmorphismReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<GlassmorphismReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<GlassmorphismAccountView />} />
      </Routes>
    </GlassmorphismLayout>
  );
};

export default GlassmorphismWebsiteEntry;
