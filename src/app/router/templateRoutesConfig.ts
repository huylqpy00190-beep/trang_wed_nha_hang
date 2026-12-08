import React, { lazy } from 'react';
import { TemplateId } from '../../shared/models';

export interface TemplateRouteDefinition {
  id: TemplateId;
  path: `/templates/${TemplateId}/*`;
  Component: React.LazyExoticComponent<React.ComponentType>;
}

const LuxuryTemplate = lazy(() => import('../../templates/luxury'));
const JapaneseTemplate = lazy(() => import('../../templates/japanese'));
const ItalianTemplate = lazy(() => import('../../templates/italian'));
const StreetFoodTemplate = lazy(() => import('../../templates/street-food'));
const BurgerTemplate = lazy(() => import('../../templates/burger'));
const SeafoodTemplate = lazy(() => import('../../templates/seafood'));
const VietnameseTemplate = lazy(() => import('../../templates/vietnamese'));
const CyberpunkTemplate = lazy(() => import('../../templates/cyberpunk'));
const OrganicTemplate = lazy(() => import('../../templates/organic'));
const CafeTemplate = lazy(() => import('../../templates/cafe'));
const SteakhouseTemplate = lazy(() => import('../../templates/steakhouse'));
const KoreanBbqTemplate = lazy(() => import('../../templates/korean-bbq'));
const GlassmorphismTemplate = lazy(() => import('../../templates/glassmorphism'));
const RooftopTemplate = lazy(() => import('../../templates/rooftop'));

export const TEMPLATE_ROUTE_DEFINITIONS: TemplateRouteDefinition[] = [
  { id: 'luxury', path: '/templates/luxury/*', Component: LuxuryTemplate },
  { id: 'japanese', path: '/templates/japanese/*', Component: JapaneseTemplate },
  { id: 'italian', path: '/templates/italian/*', Component: ItalianTemplate },
  { id: 'street-food', path: '/templates/street-food/*', Component: StreetFoodTemplate },
  { id: 'burger', path: '/templates/burger/*', Component: BurgerTemplate },
  { id: 'seafood', path: '/templates/seafood/*', Component: SeafoodTemplate },
  { id: 'vietnamese', path: '/templates/vietnamese/*', Component: VietnameseTemplate },
  { id: 'cyberpunk', path: '/templates/cyberpunk/*', Component: CyberpunkTemplate },
  { id: 'organic', path: '/templates/organic/*', Component: OrganicTemplate },
  { id: 'cafe', path: '/templates/cafe/*', Component: CafeTemplate },
  { id: 'steakhouse', path: '/templates/steakhouse/*', Component: SteakhouseTemplate },
  { id: 'korean-bbq', path: '/templates/korean-bbq/*', Component: KoreanBbqTemplate },
  { id: 'glassmorphism', path: '/templates/glassmorphism/*', Component: GlassmorphismTemplate },
  { id: 'rooftop', path: '/templates/rooftop/*', Component: RooftopTemplate },
];
