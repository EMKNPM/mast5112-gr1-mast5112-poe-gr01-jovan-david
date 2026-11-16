import { roundToCents } from './format';
import { COURSES, type Course, type MenuItem } from '../types';

export interface CourseStats {
  course: Course;
  count: number;
  averagePrice: number;
  totalValue: number;
  /** Share of the whole menu, 0–1. */
  share: number;
}

export interface PriceBucket {
  label: string;
  min: number;
  max: number | null;
  count: number;
}

export interface MenuStatistics {
  hasItems: boolean;
  totalItems: number;
  availableCount: number;
  unavailableCount: number;
  averagePrice: number;
  medianPrice: number;
  totalValue: number;
  highestPriceItem: MenuItem | null;
  lowestPriceItem: MenuItem | null;
  mostCommonCourse: Course | null;
  courses: CourseStats[];
  buckets: PriceBucket[];
}

const BUCKET_DEFINITIONS: Array<{ label: string; min: number; max: number | null }> = [
  { label: 'Under R75', min: 0, max: 75 },
  { label: 'R75 – R150', min: 75, max: 150 },
  { label: 'R150 – R250', min: 150, max: 250 },
  { label: 'R250 +', min: 250, max: null },
];

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return roundToCents(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return roundToCents((sorted[middle - 1] + sorted[middle]) / 2);
  }
  return sorted[middle];
}

/**
 * Derives every figure shown on the statistics screen. All values are computed
 * from the live menu so edits and deletions are reflected immediately.
 */
export function computeMenuStatistics(items: MenuItem[]): MenuStatistics {
  const prices = items.map((item) => item.price);
  const totalItems = items.length;

  const courses: CourseStats[] = COURSES.map((course) => {
    const courseItems = items.filter((item) => item.course === course);
    const totalValue = roundToCents(
      courseItems.reduce((sum, item) => sum + item.price, 0),
    );
    return {
      course,
      count: courseItems.length,
      averagePrice: average(courseItems.map((item) => item.price)),
      totalValue,
      share: totalItems === 0 ? 0 : courseItems.length / totalItems,
    };
  });

  const mostCommonCourse = courses.reduce<CourseStats | null>((best, entry) => {
    if (entry.count === 0) return best;
    if (!best || entry.count > best.count) return entry;
    return best;
  }, null);

  const buckets: PriceBucket[] = BUCKET_DEFINITIONS.map((bucket) => ({
    ...bucket,
    count: items.filter(
      (item) =>
        item.price >= bucket.min &&
        (bucket.max === null || item.price < bucket.max),
    ).length,
  }));

  const sortedByPrice = [...items].sort((a, b) => a.price - b.price);

  return {
    hasItems: totalItems > 0,
    totalItems,
    availableCount: items.filter((item) => item.available).length,
    unavailableCount: items.filter((item) => !item.available).length,
    averagePrice: average(prices),
    medianPrice: median(prices),
    totalValue: roundToCents(prices.reduce((sum, price) => sum + price, 0)),
    highestPriceItem:
      sortedByPrice.length > 0 ? sortedByPrice[sortedByPrice.length - 1] : null,
    lowestPriceItem: sortedByPrice.length > 0 ? sortedByPrice[0] : null,
    mostCommonCourse: mostCommonCourse?.course ?? null,
    courses,
    buckets,
  };
}

/** Plain-language insights shown under the statistics cards. */
export function buildInsights(stats: MenuStatistics): string[] {
  if (!stats.hasItems) return [];

  const insights: string[] = [];

  if (stats.mostCommonCourse) {
    const entry = stats.courses.find((course) => course.course === stats.mostCommonCourse);
    if (entry) {
      insights.push(
        `${stats.mostCommonCourse} dishes make up ${Math.round(entry.share * 100)}% of the menu.`,
      );
    }
  }

  if (stats.highestPriceItem && stats.lowestPriceItem) {
    insights.push(
      `${stats.highestPriceItem.name} is the priciest dish at R ${stats.highestPriceItem.price.toFixed(2)}, while ${stats.lowestPriceItem.name} is the most affordable.`,
    );
  }

  if (stats.unavailableCount > 0) {
    insights.push(
      `${stats.unavailableCount} ${stats.unavailableCount === 1 ? 'dish is' : 'dishes are'} marked unavailable for service tonight.`,
    );
  } else {
    insights.push('Every dish is currently available for service.');
  }

  const balancedCourse = stats.courses.find((course) => course.count === 0);
  if (balancedCourse) {
    insights.push(`No ${balancedCourse.course.toLowerCase()} dishes yet — the menu is unbalanced.`);
  }

  return insights;
}
