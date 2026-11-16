/**
 * Shared domain types for the Chef's Menu application.
 * Reference: TypeScript — Everyday Types
 * (https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
 */

/** The three courses the restaurant serves. */
export const COURSES = ['Starter', 'Main', 'Dessert'] as const;

export type Course = (typeof COURSES)[number];

/** A single dish on the menu. */
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: Course;
  /** Price in Rand, always stored as a number so statistics stay accurate. */
  price: number;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

/** The values a user can provide when creating or editing a dish. */
export type MenuItemInput = Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>;

/** Raw text values held by the add/edit form before validation. */
export interface MenuItemDraft {
  name: string;
  description: string;
  course: Course;
  price: string;
  available: boolean;
}

/** Fields of the form that can carry a validation error. */
export type MenuFieldName = 'name' | 'description' | 'course' | 'price';

export type MenuFormErrors = Partial<Record<MenuFieldName, string>>;

export const SORT_OPTIONS = [
  { key: 'name-asc', label: 'Name (A–Z)' },
  { key: 'price-asc', label: 'Price (low to high)' },
  { key: 'price-desc', label: 'Price (high to low)' },
  { key: 'newest', label: 'Recently added' },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]['key'];

export type AvailabilityFilter = 'All' | 'Available' | 'Unavailable';

/** Every search, filter and sort value used by the menu screen. */
export interface MenuFilters {
  query: string;
  course: Course | 'All';
  availability: AvailabilityFilter;
  minPrice: string;
  maxPrice: string;
  sort: SortKey;
}
