import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { fineDiningManifest } from './manifest';
import styles from './tokens.module.css';

export const FineDiningSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={fineDiningManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default FineDiningSiteApp;
