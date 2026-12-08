import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/koreanBbqCatalog';
import { KoreanBbqLayout } from './layout/KoreanBbqLayout';
import {
  KoreanBbqAccountView,
  KoreanBbqBookingSection,
  KoreanBbqCartCheckoutView,
  KoreanBbqDishDetailView,
  KoreanBbqHomeView,
  KoreanBbqMenuSection,
  KoreanBbqPromotionsSection,
  KoreanBbqReviewsAndContactSection,
} from './pages/KoreanBbqPages';

export const KoreanBbqWebsiteEntry: React.FC = () => {
  return (
    <KoreanBbqLayout>
      <Routes>
        <Route index element={<KoreanBbqHomeView />} />
        <Route path="menu" element={<KoreanBbqMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<KoreanBbqDishDetailView />} />
        <Route path="booking" element={<KoreanBbqBookingSection />} />
        <Route path="cart" element={<KoreanBbqCartCheckoutView />} />
        <Route path="checkout" element={<KoreanBbqCartCheckoutView />} />
        <Route path="promotions" element={<KoreanBbqPromotionsSection />} />
        <Route path="reviews" element={<KoreanBbqReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<KoreanBbqReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<KoreanBbqAccountView />} />
      </Routes>
    </KoreanBbqLayout>
  );
};

export default KoreanBbqWebsiteEntry;
