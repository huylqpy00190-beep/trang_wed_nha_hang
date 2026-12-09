import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { japaneseOmakaseManifest } from './manifest';
import styles from './tokens.module.css';

export const JapaneseOmakaseSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={japaneseOmakaseManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default JapaneseOmakaseSiteApp;
