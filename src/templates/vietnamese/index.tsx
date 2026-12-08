import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/vietnameseCatalog';
import { VietnameseLayout } from './layout/VietnameseLayout';
import {
  VietnameseAccountView,
  VietnameseBookingSection,
  VietnameseCartCheckoutView,
  VietnameseDishDetailView,
  VietnameseHomeView,
  VietnameseMenuSection,
  VietnamesePromotionsSection,
  VietnameseReviewsAndContactSection,
} from './pages/VietnamesePages';

export const VietnameseWebsiteEntry: React.FC = () => {
  return (
    <VietnameseLayout>
      <Routes>
        <Route index element={<VietnameseHomeView />} />
        <Route path="menu" element={<VietnameseMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<VietnameseDishDetailView />} />
        <Route path="booking" element={<VietnameseBookingSection />} />
        <Route path="cart" element={<VietnameseCartCheckoutView />} />
        <Route path="checkout" element={<VietnameseCartCheckoutView />} />
        <Route path="promotions" element={<VietnamesePromotionsSection />} />
        <Route path="reviews" element={<VietnameseReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<VietnameseReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<VietnameseAccountView />} />
      </Routes>
    </VietnameseLayout>
  );
};

export default VietnameseWebsiteEntry;
