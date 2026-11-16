import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  loadMenuItems,
  restoreSeedMenu,
  saveMenuItems,
} from '../storage/menuStorage';
import type { MenuItem, MenuItemInput } from '../types';

// Reference: React — useEffect (https://react.dev/reference/react/useEffect)
// Reference: React — useMemo (https://react.dev/reference/react/useMemo)

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export interface UseMenuResult {
  items: MenuItem[];
  loading: boolean;
  error: string | null;
  addItem: (input: MenuItemInput) => MenuItem;
  updateItem: (id: string, input: MenuItemInput) => MenuItem | null;
  deleteItem: (id: string) => void;
  restoreSamples: () => void;
  clearError: () => void;
}

/**
 * Single source of truth for the menu. Every mutation updates the UI first and
 * then persists to AsyncStorage, so changes are reflected everywhere at once.
 */
export function useMenu(): UseMenuResult {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const itemsRef = useRef<MenuItem[]>([]);

  const applyItems = useCallback((next: MenuItem[]) => {
    itemsRef.current = next;
    setItems(next);
  }, []);

  useEffect(() => {
    let active = true;

    loadMenuItems()
      .then((stored) => {
        if (!active) return;
        itemsRef.current = stored;
        setItems(stored);
      })
      .catch(() => {
        if (active) setError('Could not load the saved menu. Showing a fresh menu.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const persist = useCallback((next: MenuItem[]) => {
    saveMenuItems(next).catch(() => {
      setError('Your change was applied but could not be saved to this device.');
    });
  }, []);

  const addItem = useCallback(
    (input: MenuItemInput): MenuItem => {
      const now = new Date().toISOString();
      const item: MenuItem = {
        ...input,
        id: createId(),
        createdAt: now,
        updatedAt: now,
      };
      const next = [item, ...itemsRef.current];
      applyItems(next);
      persist(next);
      return item;
    },
    [applyItems, persist],
  );

  const updateItem = useCallback(
    (id: string, input: MenuItemInput): MenuItem | null => {
      const existing = itemsRef.current.find((item) => item.id === id);
      if (!existing) return null;

      const updated: MenuItem = {
        ...existing,
        ...input,
        updatedAt: new Date().toISOString(),
      };
      const next = itemsRef.current.map((item) => (item.id === id ? updated : item));
      applyItems(next);
      persist(next);
      return updated;
    },
    [applyItems, persist],
  );

  const deleteItem = useCallback(
    (id: string) => {
      const next = itemsRef.current.filter((item) => item.id !== id);
      applyItems(next);
      persist(next);
    },
    [applyItems, persist],
  );

  const restoreSamples = useCallback(() => {
    restoreSeedMenu()
      .then((sample) => applyItems([...sample]))
      .catch(() => setError('Could not restore the sample menu.'));
  }, [applyItems]);

  const clearError = useCallback(() => setError(null), []);

  return useMemo(
    () => ({
      items,
      loading,
      error,
      addItem,
      updateItem,
      deleteItem,
      restoreSamples,
      clearError,
    }),
    [items, loading, error, addItem, updateItem, deleteItem, restoreSamples, clearError],
  );
}
