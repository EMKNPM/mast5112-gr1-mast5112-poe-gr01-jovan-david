import {
  COURSES,
  type Course,
  type MenuFormErrors,
  type MenuItem,
  type MenuItemDraft,
  type MenuItemInput,
} from '../types';

/** Business rules for a menu item, shared by the form and the tests of truth. */
export const MENU_LIMITS = {
  nameMin: 2,
  nameMax: 40,
  descriptionMax: 120,
  priceMin: 1,
  priceMax: 5000,
} as const;

const validCourses = new Set<string>(COURSES);

/** Empty form values used when adding a dish. */
export const EMPTY_DRAFT: MenuItemDraft = {
  name: '',
  description: '',
  course: 'Main',
  price: '',
  available: true,
};

/**
 * Parses a price typed by the user. Accepts `95`, `95.5`, `95,50` and `R95`.
 * Returns null when the text is not a valid amount.
 */
export function parsePrice(input: string): number | null {
  const cleaned = input.replace(/[Rr\s]/g, '').replace(',', '.');
  if (cleaned === '' || !/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return null;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** True when another dish (ignoring `ignoreId`) already uses this name. */
export function isDuplicateName(
  name: string,
  items: MenuItem[],
  ignoreId?: string,
): boolean {
  const target = name.trim().toLowerCase();
  return items.some(
    (item) => item.id !== ignoreId && item.name.trim().toLowerCase() === target,
  );
}

export interface ValidationResult {
  valid: boolean;
  errors: MenuFormErrors;
}

/**
 * Validates a full draft. When editing, pass the item's id so the dish does not
 * collide with its own name.
 */
export function validateMenuItemDraft(
  draft: MenuItemDraft,
  items: MenuItem[],
  editingId?: string,
): ValidationResult {
  const errors: MenuFormErrors = {};
  const name = draft.name.trim();
  const description = draft.description.trim();

  if (!name) {
    errors.name = 'Enter a dish name.';
  } else if (name.length < MENU_LIMITS.nameMin) {
    errors.name = `Use at least ${MENU_LIMITS.nameMin} characters.`;
  } else if (name.length > MENU_LIMITS.nameMax) {
    errors.name = `Keep the name under ${MENU_LIMITS.nameMax} characters.`;
  } else if (isDuplicateName(name, items, editingId)) {
    errors.name = `“${name}” is already on the menu.`;
  }

  if (description.length > MENU_LIMITS.descriptionMax) {
    errors.description = `Keep the description under ${MENU_LIMITS.descriptionMax} characters.`;
  }

  if (!validCourses.has(draft.course)) {
    errors.course = 'Choose a course for this dish.';
  }

  const price = parsePrice(draft.price);
  if (!draft.price.trim()) {
    errors.price = 'Enter a price.';
  } else if (price === null) {
    errors.price = 'Use numbers only, for example 95 or 95.50.';
  } else if (price < MENU_LIMITS.priceMin) {
    errors.price = `Price must be at least R ${MENU_LIMITS.priceMin}.`;
  } else if (price > MENU_LIMITS.priceMax) {
    errors.price = `Price cannot be more than R ${MENU_LIMITS.priceMax}.`;
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/** Converts a validated draft into the values stored on a menu item. */
export function draftToInput(draft: MenuItemDraft): MenuItemInput {
  return {
    name: draft.name.trim(),
    description: draft.description.trim(),
    course: draft.course as Course,
    price: parsePrice(draft.price) ?? 0,
    available: draft.available,
  };
}

/** Loads an existing dish into the form, or returns a blank draft. */
export function toDraft(item?: MenuItem | null): MenuItemDraft {
  if (!item) return { ...EMPTY_DRAFT };
  return {
    name: item.name,
    description: item.description,
    course: item.course,
    price: item.price.toFixed(2),
    available: item.available,
  };
}

/** True when the form differs from its starting values. */
export function isDraftDirty(draft: MenuItemDraft, initial: MenuItemDraft): boolean {
  return (
    draft.name !== initial.name ||
    draft.description !== initial.description ||
    draft.course !== initial.course ||
    draft.price !== initial.price ||
    draft.available !== initial.available
  );
}
