import AsyncStorage from '@react-native-async-storage/async-storage';

import { SEED_MENU_ITEMS } from '../data/seedMenu';
import { COURSES, type Course, type MenuItem } from '../types';

// Reference: Expo — AsyncStorage (https://docs.expo.dev/versions/v54.0.0/sdk/async-storage/)

const STORAGE_KEY = 'chefs-menu:items:v1';

const validCourses = new Set<string>(COURSES);

/** Rejects anything in storage that no longer matches the MenuItem shape. */
function isMenuItem(value: unknown): value is MenuItem {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.course === 'string' &&
    validCourses.has(candidate.course) &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.available === 'boolean' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

function parseStoredItems(raw: string | null): MenuItem[] | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.filter(isMenuItem).map((item) => ({
      ...item,
      course: item.course as Course,
    }));
  } catch {
    return null;
  }
}

/**
 * Reads the saved menu. On first launch the sample catalogue is stored so the
 * app always has something to show.
 */
export async function loadMenuItems(): Promise<MenuItem[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  const stored = parseStoredItems(raw);
  if (stored) return stored;

  await saveMenuItems(SEED_MENU_ITEMS);
  return SEED_MENU_ITEMS;
}

export async function saveMenuItems(items: MenuItem[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/** Wipes user changes and returns the sample catalogue. */
export async function restoreSeedMenu(): Promise<MenuItem[]> {
  await saveMenuItems(SEED_MENU_ITEMS);
  return SEED_MENU_ITEMS;
}

export { STORAGE_KEY };
