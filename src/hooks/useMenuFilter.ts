import { useMemo, useState } from 'react';
import { getTrilingualSearchBlob } from '../i18n/I18nContext';
import { DishItem } from '../types/concept';

function stripVi(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/ß/g, 'ss')
    .toLowerCase();
}

export function useMenuFilter(dishes: DishItem[], initialCategory = 'all') {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTag, setActiveTag] = useState<string>('all');

  const filteredDishes = useMemo(() => {
    const q = stripVi(searchQuery.trim());
    return dishes.filter((dish) => {
      const matchCat = activeCategory === 'all' || dish.category === activeCategory;
      const matchTag =
        activeTag === 'all' ||
        (dish.dietaryTags && dish.dietaryTags.includes(activeTag)) ||
        (dish.cookingStyles && dish.cookingStyles.some((s) => s.name === activeTag));
      const matchQuery =
        !q ||
        stripVi(getTrilingualSearchBlob([dish.name, dish.description, dish.subName])).includes(q);
      return matchCat && matchTag && matchQuery;
    });
  }, [dishes, activeCategory, searchQuery, activeTag]);

  return {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    activeTag,
    setActiveTag,
    filteredDishes,
  };
}
