import { courseTheme } from '../theme';
import { COURSES, type Course, type MenuFilters, type MenuItem, type SortKey } from '../types';

/** Filters shown when the menu screen opens. */
export const DEFAULT_FILTERS: MenuFilters = {
  query: '',
  course: 'All',
  availability: 'All',
  minPrice: '',
  maxPrice: '',
  sort: 'name-asc',
};

function normalise(value: string): string {
  return value.trim().toLowerCase();
}

/** Every word typed must appear in the name, description or course. */
export function matchesQuery(item: MenuItem, query: string): boolean {
  const needle = normalise(query);
  if (!needle) return true;
  const haystack = `${item.name} ${item.description} ${item.course}`.toLowerCase();
  return needle.split(/\s+/).every((token) => haystack.includes(token));
}

function parseBound(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value.replace(',', '.'));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

/** Applies the search text, course, availability and price range together. */
export function applyFilters(items: MenuItem[], filters: MenuFilters): MenuItem[] {
  const min = parseBound(filters.minPrice);
  const max = parseBound(filters.maxPrice);

  return items.filter((item) => {
    if (!matchesQuery(item, filters.query)) return false;
    if (filters.course !== 'All' && item.course !== filters.course) return false;
    if (filters.availability === 'Available' && !item.available) return false;
    if (filters.availability === 'Unavailable' && item.available) return false;
    if (min !== null && item.price < min) return false;
    if (max !== null && item.price > max) return false;
    return true;
  });
}

/** Returns a new array ordered by the selected sort key. */
export function sortItems(items: MenuItem[], sort: SortKey): MenuItem[] {
  const sorted = [...items];
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
      break;
    case 'newest':
      sorted.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
      break;
    case 'name-asc':
    default:
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }
  return sorted;
}

export interface MenuSection {
  course: Course;
  title: string;
  description: string;
  accent: string;
  data: MenuItem[];
}

/** Groups dishes into Starters, Mains and Desserts, skipping empty courses. */
export function groupItemsByCourse(items: MenuItem[]): MenuSection[] {
  return COURSES.map((course) => ({
    course,
    title: course === 'Main' ? 'Mains' : `${course}s`,
    description: courseTheme[course].description,
    accent: courseTheme[course].accent,
    data: items.filter((item) => item.course === course),
  })).filter((section) => section.data.length > 0);
}

/** Count of filters the user has changed (search text is tracked separately). */
export function countActiveFilters(filters: MenuFilters): number {
  let count = 0;
  if (filters.course !== 'All') count += 1;
  if (filters.availability !== 'All') count += 1;
  if (filters.minPrice.trim()) count += 1;
  if (filters.maxPrice.trim()) count += 1;
  if (filters.sort !== DEFAULT_FILTERS.sort) count += 1;
  return count;
}

export function hasActiveFilters(filters: MenuFilters): boolean {
  return filters.query.trim().length > 0 || countActiveFilters(filters) > 0;
}

/** Cheapest and priciest dishes, used to seed the price-range placeholders. */
export function priceRange(items: MenuItem[]): { min: number; max: number } {
  if (items.length === 0) return { min: 0, max: 0 };
  const prices = items.map((item) => item.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
