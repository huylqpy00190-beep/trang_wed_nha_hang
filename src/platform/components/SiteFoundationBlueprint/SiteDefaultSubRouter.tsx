import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { SITE_SUBROUTE_BLUEPRINTS } from '@core/site-engine/types';
import { SiteFoundationBlueprint } from './SiteFoundationBlueprint';

/**
 * Phase-1 Standard Sub-Router Dispatcher:
 * Eliminates repetitive route boilerplate across the 10 site entry points during the foundation stage.
 * When developing any individual website (e.g. src/sites/01-fine-dining/index.tsx),
 * replace <SiteDefaultSubRouter /> directly with that site's bespoke <Layout> & <Routes>.
 */
export const SiteDefaultSubRouter: React.FC = () => {
  return (
    <Routes>
      {SITE_SUBROUTE_BLUEPRINTS.map((item) =>
        item.segment === '' ? (
          <Route
            key="index"
            index
            element={
              <SiteFoundationBlueprint
                sectionTitle={item.label}
                sectionRole={item.responsibility}
              />
            }
          />
        ) : (
          <Route
            key={item.segment}
            path={item.segment}
            element={
              <SiteFoundationBlueprint
                sectionTitle={item.label}
                sectionRole={item.responsibility}
              />
            }
          />
        )
      )}
      <Route
        path="menu/:dishSlug"
        element={
          <SiteFoundationBlueprint
            sectionTitle="Chi tiết món ăn"
            sectionRole="Trang thông tin chuyên sâu món ăn, khẩu phần & gợi ý phối vị"
          />
        }
      />
      <Route path="*" element={<Navigate to="." replace />} />
    </Routes>
  );
};
