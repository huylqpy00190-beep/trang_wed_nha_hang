import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/organicCatalog';
import { OrganicLayout } from './layout/OrganicLayout';
import {
  OrganicAccountView,
  OrganicBookingSection,
  OrganicCartCheckoutView,
  OrganicDishDetailView,
  OrganicHomeView,
  OrganicMenuSection,
  OrganicPromotionsSection,
  OrganicReviewsAndContactSection,
} from './pages/OrganicPages';

export const OrganicWebsiteEntry: React.FC = () => {
  return (
    <OrganicLayout>
      <Routes>
        <Route index element={<OrganicHomeView />} />
        <Route path="menu" element={<OrganicMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<OrganicDishDetailView />} />
        <Route path="booking" element={<OrganicBookingSection />} />
        <Route path="cart" element={<OrganicCartCheckoutView />} />
        <Route path="checkout" element={<OrganicCartCheckoutView />} />
        <Route path="promotions" element={<OrganicPromotionsSection />} />
        <Route path="reviews" element={<OrganicReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<OrganicReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<OrganicAccountView />} />
      </Routes>
    </OrganicLayout>
  );
};

export default OrganicWebsiteEntry;
