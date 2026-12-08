import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/steakhouseCatalog';
import { SteakhouseLayout } from './layout/SteakhouseLayout';
import {
  SteakhouseAccountView,
  SteakhouseBookingSection,
  SteakhouseCartCheckoutView,
  SteakhouseDishDetailView,
  SteakhouseHomeView,
  SteakhouseMenuSection,
  SteakhousePromotionsSection,
  SteakhouseReviewsAndContactSection,
} from './pages/SteakhousePages';

export const SteakhouseWebsiteEntry: React.FC = () => {
  return (
    <SteakhouseLayout>
      <Routes>
        <Route index element={<SteakhouseHomeView />} />
        <Route path="menu" element={<SteakhouseMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<SteakhouseDishDetailView />} />
        <Route path="booking" element={<SteakhouseBookingSection />} />
        <Route path="cart" element={<SteakhouseCartCheckoutView />} />
        <Route path="checkout" element={<SteakhouseCartCheckoutView />} />
        <Route path="promotions" element={<SteakhousePromotionsSection />} />
        <Route path="reviews" element={<SteakhouseReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<SteakhouseReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<SteakhouseAccountView />} />
      </Routes>
    </SteakhouseLayout>
  );
};

export default SteakhouseWebsiteEntry;
