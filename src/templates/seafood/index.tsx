import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/seafoodCatalog';
import { SeafoodLayout } from './layout/SeafoodLayout';
import {
  SeafoodAccountView,
  SeafoodBookingSection,
  SeafoodCartCheckoutView,
  SeafoodDishDetailView,
  SeafoodHomeView,
  SeafoodMenuSection,
  SeafoodPromotionsSection,
  SeafoodReviewsAndContactSection,
} from './pages/SeafoodPages';

export const SeafoodWebsiteEntry: React.FC = () => {
  return (
    <SeafoodLayout>
      <Routes>
        <Route index element={<SeafoodHomeView />} />
        <Route path="menu" element={<SeafoodMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<SeafoodDishDetailView />} />
        <Route path="booking" element={<SeafoodBookingSection />} />
        <Route path="cart" element={<SeafoodCartCheckoutView />} />
        <Route path="checkout" element={<SeafoodCartCheckoutView />} />
        <Route path="promotions" element={<SeafoodPromotionsSection />} />
        <Route path="reviews" element={<SeafoodReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<SeafoodReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<SeafoodAccountView />} />
      </Routes>
    </SeafoodLayout>
  );
};

export default SeafoodWebsiteEntry;
