import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { koreanBbqManifest } from './manifest';
import styles from './tokens.module.css';

export const KoreanBbqSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={koreanBbqManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default KoreanBbqSiteApp;
