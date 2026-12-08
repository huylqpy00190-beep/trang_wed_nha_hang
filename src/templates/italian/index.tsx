import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/italianCatalog';
import { ItalianLayout } from './layout/ItalianLayout';
import {
  ItalianAccountView,
  ItalianBookingSection,
  ItalianCartCheckoutView,
  ItalianDishDetailView,
  ItalianHomeView,
  ItalianMenuSection,
  ItalianPromotionsSection,
  ItalianReviewsAndContactSection,
} from './pages/ItalianPages';

export const ItalianWebsiteEntry: React.FC = () => {
  return (
    <ItalianLayout>
      <Routes>
        <Route index element={<ItalianHomeView />} />
        <Route path="menu" element={<ItalianMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<ItalianDishDetailView />} />
        <Route path="booking" element={<ItalianBookingSection />} />
        <Route path="cart" element={<ItalianCartCheckoutView />} />
        <Route path="checkout" element={<ItalianCartCheckoutView />} />
        <Route path="promotions" element={<ItalianPromotionsSection />} />
        <Route path="reviews" element={<ItalianReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<ItalianReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<ItalianAccountView />} />
      </Routes>
    </ItalianLayout>
  );
};

export default ItalianWebsiteEntry;
