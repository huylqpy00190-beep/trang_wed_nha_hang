import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import './data/fineDiningData';
import { LuxuryLayout } from './layout/LuxuryLayout';
import { fineDiningManifest } from './manifest';
import { LuxuryEditorialPage } from './pages/LuxuryEditorialPage';
import styles from './tokens.module.css';

export const FineDiningSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={fineDiningManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <LuxuryLayout>
      {({ openReservation }) => (
        <Routes>
          <Route
            index
            element={<LuxuryEditorialPage onOpenReservationModal={openReservation} />}
          />
          <Route
            path="about"
            element={
              <LuxuryEditorialPage
                initialSectionId="gioi-thieu"
                onOpenReservationModal={openReservation}
              />
            }
          />
          <Route
            path="menu/*"
            element={
              <LuxuryEditorialPage
                initialSectionId="thuc-don"
                onOpenReservationModal={openReservation}
              />
            }
          />
          <Route
            path="booking"
            element={
              <LuxuryEditorialPage
                initialSectionId="dat-ban"
                onOpenReservationModal={openReservation}
              />
            }
          />
          <Route
            path="contact"
            element={
              <LuxuryEditorialPage
                initialSectionId="lien-he"
                onOpenReservationModal={openReservation}
              />
            }
          />
          <Route path="*" element={<Navigate to="." replace />} />
        </Routes>
      )}
    </LuxuryLayout>
  </SiteIsolationProvider>
);

export default FineDiningSiteApp;
