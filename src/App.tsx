import React from 'react';
import { AppRouter } from './app/router/AppRouter';
import { I18nProvider } from './i18n/I18nContext';
import { SharedAuthProvider } from './shared/auth';
import { TrattoriaProvider } from './trattoria/context/TrattoriaStore';

export const App: React.FC = () => {
  return (
    <I18nProvider>
      <SharedAuthProvider>
        <TrattoriaProvider>
          <AppRouter />
        </TrattoriaProvider>
      </SharedAuthProvider>
    </I18nProvider>
  );
};

