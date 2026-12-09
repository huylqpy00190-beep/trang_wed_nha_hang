import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { vietnameseHeritageManifest } from './manifest';
import styles from './tokens.module.css';

export const VietnameseHeritageSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={vietnameseHeritageManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default VietnameseHeritageSiteApp;
