import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { nordicOrganicManifest } from './manifest';
import styles from './tokens.module.css';

export const NordicOrganicSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={nordicOrganicManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default NordicOrganicSiteApp;
