import React from 'react';
import { SharedAuthProvider } from '@core/index';
import { I18nProvider } from '@i18n/I18nContext';
import { AppRouter } from '@platform/router/AppRouter';

export const App: React.FC = () => {
  return (
    <I18nProvider>
      <SharedAuthProvider>
        <AppRouter />
      </SharedAuthProvider>
    </I18nProvider>
  );
};
