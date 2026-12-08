import { useMemo, useState } from 'react';
import { MenuQueryFilter } from '../api/contracts';
import { DishAvailability, TemplateId } from '../models';
import { getDishBySlug, getMenuCategories, getMenuDishes } from '../services/menuService';

export function useTemplateMenu(templateId: TemplateId) {
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [priceRange, setPriceRange] = useState<'all' | 'under250' | '250to400' | 'over400'>('all');
  const [availability, setAvailability] = useState<'all' | DishAvailability>('all');
  const [onlyVegetarian, setOnlyVegetarian] = useState<boolean>(false);
  const [dietaryTag, setDietaryTag] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const categories = useMemo(() => getMenuCategories(templateId), [templateId]);

  const filter: MenuQueryFilter = useMemo(
    () => ({
      category,
      search,
      priceRange,
      availability,
      onlyVegetarian,
      dietaryTag,
      sortBy,
    }),
    [availability, category, dietaryTag, onlyVegetarian, priceRange, search, sortBy]
  );

  const dishes = useMemo(() => getMenuDishes(templateId, filter), [filter, templateId]);

  const resetFilters = () => {
    setCategory('all');
    setSearch('');
    setPriceRange('all');
    setAvailability('all');
    setOnlyVegetarian(false);
    setDietaryTag('all');
    setSortBy('featured');
  };

  return {
    categories,
    dishes,
    category,
    setCategory,
    search,
    setSearch,
    priceRange,
    setPriceRange,
    availability,
    setAvailability,
    onlyVegetarian,
    setOnlyVegetarian,
    dietaryTag,
    setDietaryTag,
    sortBy,
    setSortBy,
    resetFilters,
    findDishBySlug: (slug: string) => getDishBySlug(templateId, slug),
  };
}
