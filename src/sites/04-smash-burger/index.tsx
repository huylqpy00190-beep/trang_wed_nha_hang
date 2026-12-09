import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { smashBurgerManifest } from './manifest';
import styles from './tokens.module.css';

export const SmashBurgerSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={smashBurgerManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default SmashBurgerSiteApp;
