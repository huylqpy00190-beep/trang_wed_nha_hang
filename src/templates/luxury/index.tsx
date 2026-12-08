import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/luxuryCatalog';
import { LuxuryLayout } from './layout/LuxuryLayout';
import {
  LuxuryAccountView,
  LuxuryBookingSection,
  LuxuryCartCheckoutView,
  LuxuryDishDetailView,
  LuxuryHomeView,
  LuxuryMenuSection,
  LuxuryPromotionsSection,
  LuxuryReviewsAndContactSection,
} from './pages/LuxuryPages';

export const LuxuryWebsiteEntry: React.FC = () => {
  return (
    <LuxuryLayout>
      <Routes>
        <Route index element={<LuxuryHomeView />} />
        <Route path="menu" element={<LuxuryMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<LuxuryDishDetailView />} />
        <Route path="booking" element={<LuxuryBookingSection />} />
        <Route path="cart" element={<LuxuryCartCheckoutView />} />
        <Route path="checkout" element={<LuxuryCartCheckoutView />} />
        <Route path="promotions" element={<LuxuryPromotionsSection />} />
        <Route path="reviews" element={<LuxuryReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<LuxuryReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<LuxuryAccountView />} />
      </Routes>
    </LuxuryLayout>
  );
};

export default LuxuryWebsiteEntry;
