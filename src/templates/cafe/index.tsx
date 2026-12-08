import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/cafeCatalog';
import { CafeLayout } from './layout/CafeLayout';
import {
  CafeAccountView,
  CafeBookingSection,
  CafeCartCheckoutView,
  CafeDishDetailView,
  CafeHomeView,
  CafeMenuSection,
  CafePromotionsSection,
  CafeReviewsAndContactSection,
} from './pages/CafePages';

export const CafeWebsiteEntry: React.FC = () => {
  return (
    <CafeLayout>
      <Routes>
        <Route index element={<CafeHomeView />} />
        <Route path="menu" element={<CafeMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<CafeDishDetailView />} />
        <Route path="booking" element={<CafeBookingSection />} />
        <Route path="cart" element={<CafeCartCheckoutView />} />
        <Route path="checkout" element={<CafeCartCheckoutView />} />
        <Route path="promotions" element={<CafePromotionsSection />} />
        <Route path="reviews" element={<CafeReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<CafeReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<CafeAccountView />} />
      </Routes>
    </CafeLayout>
  );
};

export default CafeWebsiteEntry;
