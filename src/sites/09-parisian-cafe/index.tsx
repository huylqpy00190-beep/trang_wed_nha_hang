import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { parisianCafeManifest } from './manifest';
import styles from './tokens.module.css';

export const ParisianCafeSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={parisianCafeManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default ParisianCafeSiteApp;
