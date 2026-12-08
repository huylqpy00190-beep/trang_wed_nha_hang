import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/japaneseCatalog';
import { JapaneseLayout } from './layout/JapaneseLayout';
import {
  JapaneseAccountView,
  JapaneseBookingSection,
  JapaneseCartCheckoutView,
  JapaneseDishDetailView,
  JapaneseHomeView,
  JapaneseMenuSection,
  JapanesePromotionsSection,
  JapaneseReviewsAndContactSection,
} from './pages/JapanesePages';

export const JapaneseWebsiteEntry: React.FC = () => {
  return (
    <JapaneseLayout>
      <Routes>
        <Route index element={<JapaneseHomeView />} />
        <Route path="menu" element={<JapaneseMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<JapaneseDishDetailView />} />
        <Route path="booking" element={<JapaneseBookingSection />} />
        <Route path="cart" element={<JapaneseCartCheckoutView />} />
        <Route path="checkout" element={<JapaneseCartCheckoutView />} />
        <Route path="promotions" element={<JapanesePromotionsSection />} />
        <Route path="reviews" element={<JapaneseReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<JapaneseReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<JapaneseAccountView />} />
      </Routes>
    </JapaneseLayout>
  );
};

export default JapaneseWebsiteEntry;
