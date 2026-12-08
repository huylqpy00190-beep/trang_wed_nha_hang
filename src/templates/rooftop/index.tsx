import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/rooftopCatalog';
import { RooftopLayout } from './layout/RooftopLayout';
import {
  RooftopAccountView,
  RooftopBookingSection,
  RooftopCartCheckoutView,
  RooftopDishDetailView,
  RooftopHomeView,
  RooftopMenuSection,
  RooftopPromotionsSection,
  RooftopReviewsAndContactSection,
} from './pages/RooftopPages';

export const RooftopWebsiteEntry: React.FC = () => {
  return (
    <RooftopLayout>
      <Routes>
        <Route index element={<RooftopHomeView />} />
        <Route path="menu" element={<RooftopMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<RooftopDishDetailView />} />
        <Route path="booking" element={<RooftopBookingSection />} />
        <Route path="cart" element={<RooftopCartCheckoutView />} />
        <Route path="checkout" element={<RooftopCartCheckoutView />} />
        <Route path="promotions" element={<RooftopPromotionsSection />} />
        <Route path="reviews" element={<RooftopReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<RooftopReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<RooftopAccountView />} />
      </Routes>
    </RooftopLayout>
  );
};

export default RooftopWebsiteEntry;
