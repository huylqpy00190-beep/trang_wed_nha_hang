import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './data/burgerCatalog';
import { BurgerLayout } from './layout/BurgerLayout';
import {
  BurgerAccountView,
  BurgerBookingSection,
  BurgerCartCheckoutView,
  BurgerDishDetailView,
  BurgerHomeView,
  BurgerMenuSection,
  BurgerPromotionsSection,
  BurgerReviewsAndContactSection,
} from './pages/BurgerPages';

export const BurgerWebsiteEntry: React.FC = () => {
  return (
    <BurgerLayout>
      <Routes>
        <Route index element={<BurgerHomeView />} />
        <Route path="menu" element={<BurgerMenuSection standalone />} />
        <Route path="menu/:dishSlug" element={<BurgerDishDetailView />} />
        <Route path="booking" element={<BurgerBookingSection />} />
        <Route path="cart" element={<BurgerCartCheckoutView />} />
        <Route path="checkout" element={<BurgerCartCheckoutView />} />
        <Route path="promotions" element={<BurgerPromotionsSection />} />
        <Route path="reviews" element={<BurgerReviewsAndContactSection mode="reviews" />} />
        <Route path="contact" element={<BurgerReviewsAndContactSection mode="contact" />} />
        <Route path="account" element={<BurgerAccountView />} />
      </Routes>
    </BurgerLayout>
  );
};

export default BurgerWebsiteEntry;
