import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/streetFoodCatalog';
import { StreetFoodLayout } from './layout/StreetFoodLayout';
import {
  StreetFoodAccountView,
  StreetFoodBookingSection,
  StreetFoodCartCheckoutView,
  StreetFoodDishDetailView,
  StreetFoodHomeView,
  StreetFoodMenuSection,
  StreetFoodPromotionsSection,
  StreetFoodReviewsAndContactSection,
} from './pages/StreetFoodPages';

export const StreetFoodWebsiteEntry: React.FC = () => {
  return (
    <StreetFoodLayout>
      <Routes>
        <Route index element={<StreetFoodHomeView />} />
        <Route path="menu" element={<StreetFoodMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<StreetFoodDishDetailView />} />
        <Route path="booking" element={<StreetFoodBookingSection />} />
        <Route path="cart" element={<StreetFoodCartCheckoutView />} />
        <Route path="checkout" element={<StreetFoodCartCheckoutView />} />
        <Route path="promotions" element={<StreetFoodPromotionsSection />} />
        <Route path="reviews" element={<StreetFoodReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<StreetFoodReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<StreetFoodAccountView />} />
      </Routes>
    </StreetFoodLayout>
  );
};

export default StreetFoodWebsiteEntry;
