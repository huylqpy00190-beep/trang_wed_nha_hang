import { getTrilingualSearchBlob } from '../../i18n/I18nContext';
import { MenuQueryFilter } from '../api/contracts';
import { MenuCategory, MenuDish, TemplateId } from '../models';
import { normalizeSearchText } from '../utils/validators';
import { getTemplateCatalog } from './templateRegistryService';

export function getMenuCategories(templateId: TemplateId): MenuCategory[] {
  return getTemplateCatalog(templateId).categories;
}

export function getMenuDishes(
  templateId: TemplateId,
  filter: MenuQueryFilter = {}
): MenuDish[] {
  const { dishes } = getTemplateCatalog(templateId);
  const q = filter.search ? normalizeSearchText(filter.search) : '';

  const filtered = dishes.filter((dish) => {
    if (filter.category && filter.category !== 'all' && dish.category !== filter.category) {
      return false;
    }
    if (
      filter.availability &&
      filter.availability !== 'all' &&
      dish.availability !== filter.availability
    ) {
      return false;
    }
    if (filter.onlyVegetarian && !dish.isVegetarian) {
      return false;
    }
    if (
      filter.dietaryTag &&
      filter.dietaryTag !== 'all' &&
      !(dish.dietaryTags && dish.dietaryTags.includes(filter.dietaryTag))
    ) {
      return false;
    }
    if (filter.priceRange === 'under250' && dish.price >= 250000) return false;
    if (filter.priceRange === '250to400' && (dish.price < 250000 || dish.price > 400000)) {
      return false;
    }
    if (filter.priceRange === 'over400' && dish.price <= 400000) return false;

    if (q) {
      const searchBlob = normalizeSearchText(
        getTrilingualSearchBlob([
          dish.name,
          dish.subtitle,
          dish.shortDesc,
          ...dish.ingredients,
        ])
      );
      if (!searchBlob.includes(q)) return false;
    }
    return true;
  });

  if (filter.sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (filter.sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
}

export function getDishBySlug(templateId: TemplateId, slug: string): MenuDish | undefined {
  return getTemplateCatalog(templateId).dishes.find((d) => d.slug === slug);
}

export function getDishById(templateId: TemplateId, dishId: string): MenuDish | undefined {
  return getTemplateCatalog(templateId).dishes.find((d) => d.id === dishId);
}

/**
 * Resolves valid default options for quick-add so required option groups are never bypassed.
 */
export function resolveDefaultDishOptions(dish: MenuDish): {
  selectedOptionsLabel: string;
  optionsExtra: number;
} {
  const labels: string[] = [];
  let extra = 0;

  for (const group of dish.optionGroups) {
    if (group.choices.length > 0 && (group.required || labels.length === 0)) {
      const first = group.choices[0];
      labels.push(first.label);
      extra += first.extraPrice;
    }
  }

  return {
    selectedOptionsLabel: labels.length > 0 ? labels.join(' · ') : 'Khẩu phần tiêu chuẩn',
    optionsExtra: extra,
  };
}
