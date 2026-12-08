import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/cyberpunkCatalog';
import { CyberpunkLayout } from './layout/CyberpunkLayout';
import {
  CyberpunkAccountView,
  CyberpunkBookingSection,
  CyberpunkCartCheckoutView,
  CyberpunkDishDetailView,
  CyberpunkHomeView,
  CyberpunkMenuSection,
  CyberpunkPromotionsSection,
  CyberpunkReviewsAndContactSection,
} from './pages/CyberpunkPages';

export const CyberpunkWebsiteEntry: React.FC = () => {
  return (
    <CyberpunkLayout>
      <Routes>
        <Route index element={<CyberpunkHomeView />} />
        <Route path="menu" element={<CyberpunkMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<CyberpunkDishDetailView />} />
        <Route path="booking" element={<CyberpunkBookingSection />} />
        <Route path="cart" element={<CyberpunkCartCheckoutView />} />
        <Route path="checkout" element={<CyberpunkCartCheckoutView />} />
        <Route path="promotions" element={<CyberpunkPromotionsSection />} />
        <Route path="reviews" element={<CyberpunkReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<CyberpunkReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<CyberpunkAccountView />} />
      </Routes>
    </CyberpunkLayout>
  );
};

export default CyberpunkWebsiteEntry;
