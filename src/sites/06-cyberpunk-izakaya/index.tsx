import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { cyberpunkIzakayaManifest } from './manifest';
import styles from './tokens.module.css';

export const CyberpunkIzakayaSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={cyberpunkIzakayaManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default CyberpunkIzakayaSiteApp;
