import React from 'react';
import { getPlatformRuntimeMode, SiteIsolationProvider } from '@core/site-engine';
import { SiteDefaultSubRouter } from '@platform/components/SiteFoundationBlueprint';
import { italianTrattoriaManifest } from './manifest';
import styles from './tokens.module.css';

export const ItalianTrattoriaSiteApp: React.FC = () => (
  <SiteIsolationProvider
    manifest={italianTrattoriaManifest}
    scopedClassName={styles.siteScope}
    runtimeMode={getPlatformRuntimeMode()}
  >
    <SiteDefaultSubRouter />
  </SiteIsolationProvider>
);

export default ItalianTrattoriaSiteApp;
