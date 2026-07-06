// Global app state: entries + settings, persisted to AsyncStorage.

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { loadAppData, saveAppData, clearAppData, getDefaultAppData } from '../storage';
import {
  MAX_ENTRY_ML,
  MAX_GOAL_ML,
  MAX_PRESET_ML,
  PRESET_IDS,
} from '../constants';
import {
  makeId,
  todayStr,
  nowTimeStr,
  isValidDateStr,
  isValidTimeStr,
  isValidPeriod,
  safeNumber,
} from '../utils';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [appData, setAppData] = useState(null); // null while loading

  useEffect(() => {
    let mounted = true;
    loadAppData()
      .then((data) => {
        if (mounted) setAppData(data ?? getDefaultAppData());
      })
      .catch(() => {
        if (mounted) setAppData(getDefaultAppData());
      });
    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback((updater) => {
    setAppData((prev) => {
      const base = prev ?? getDefaultAppData();
      const next = typeof updater === 'function' ? updater(base) : updater;
      const safeNext = next ?? base;
      saveAppData(safeNext);
      return safeNext;
    });
  }, []);

  const addEntry = useCallback(
    ({ date, time, period, amountMl, label, source }) => {
      const amount = Math.round(safeNumber(amountMl, 0));
      if (!(amount > 0) || amount > MAX_ENTRY_ML) return false;
      const entry = {
        id: makeId(),
        date: isValidDateStr(date) ? date : todayStr(),
        time: isValidTimeStr(time) ? time : nowTimeStr(),
        period: isValidPeriod(period) ? period : 'morning',
        amountMl: amount,
        label: typeof label === 'string' ? label.trim() : '',
        source: ['small_glass', 'regular_glass', 'large_bottle', 'custom'].includes(source)
          ? source
          : 'custom',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      persist((prev) => ({ ...prev, entries: [...(prev?.entries ?? []), entry] }));
      return true;
    },
    [persist]
  );

  const updateEntry = useCallback(
    (entryId, patch) => {
      if (!entryId || !patch || typeof patch !== 'object') return false;
      let updated = false;
      persist((prev) => {
        const entries = prev?.entries ?? [];
        const nextEntries = entries.map((item) => {
          if (item?.id !== entryId) return item;
          updated = true;
          const nextAmount = Math.round(safeNumber(patch.amountMl, item.amountMl));
          return {
            ...item,
            date: isValidDateStr(patch.date) ? patch.date : item.date,
            time: isValidTimeStr(patch.time) ? patch.time : item.time,
            period: isValidPeriod(patch.period) ? patch.period : item.period,
            amountMl: nextAmount > 0 && nextAmount <= MAX_ENTRY_ML ? nextAmount : item.amountMl,
            label: typeof patch.label === 'string' ? patch.label.trim() : item.label,
            updatedAt: new Date().toISOString(),
          };
        });
        return { ...prev, entries: nextEntries };
      });
      return updated;
    },
    [persist]
  );

  const deleteEntry = useCallback(
    (entryId) => {
      persist((prev) => ({
        ...prev,
        entries: (prev?.entries ?? []).filter((item) => item?.id !== entryId),
      }));
    },
    [persist]
  );

  const resetDay = useCallback(
    (date) => {
      persist((prev) => ({
        ...prev,
        entries: (prev?.entries ?? []).filter((item) => item?.date !== date),
      }));
    },
    [persist]
  );

  const setDailyGoal = useCallback(
    (goalMl) => {
      const goal = Math.round(safeNumber(goalMl, 0));
      if (!(goal > 0) || goal > MAX_GOAL_ML) return false;
      persist((prev) => ({
        ...prev,
        settings: { ...(prev?.settings ?? {}), dailyGoalMl: goal },
      }));
      return true;
    },
    [persist]
  );

  const updateGlassPreset = useCallback(
    (presetId, { name, amountMl }) => {
      if (!PRESET_IDS.includes(presetId)) return false;
      const amount = Math.round(safeNumber(amountMl, 0));
      const trimmedName = typeof name === 'string' ? name.trim() : '';
      if (trimmedName.length === 0) return false;
      if (!(amount > 0) || amount > MAX_PRESET_ML) return false;
      persist((prev) => {
        const presets = prev?.settings?.glassPresets ?? [];
        const nextPresets = presets.map((p) =>
          p?.id === presetId
            ? { ...p, name: trimmedName, amountMl: amount, updatedAt: new Date().toISOString() }
            : p
        );
        return { ...prev, settings: { ...(prev?.settings ?? {}), glassPresets: nextPresets } };
      });
      return true;
    },
    [persist]
  );

  const setReminderSettings = useCallback(
    (partial) => {
      persist((prev) => ({
        ...prev,
        settings: {
          ...(prev?.settings ?? {}),
          reminders: { ...(prev?.settings?.reminders ?? {}), ...(partial ?? {}) },
        },
      }));
    },
    [persist]
  );

  const setCompactMode = useCallback(
    (value) => {
      persist((prev) => ({
        ...prev,
        settings: { ...(prev?.settings ?? {}), compactMode: value === true },
      }));
    },
    [persist]
  );

  const setOnboardingCompleted = useCallback(
    (value) => {
      persist((prev) => ({
        ...prev,
        settings: { ...(prev?.settings ?? {}), onboardingCompleted: value === true },
      }));
    },
    [persist]
  );

  const deleteAllEntries = useCallback(() => {
    persist((prev) => ({ ...prev, entries: [] }));
  }, [persist]);

  const resetAllData = useCallback(() => {
    clearAppData();
    setAppData(getDefaultAppData());
  }, []);

  const value = useMemo(
    () => ({
      appData,
      addEntry,
      updateEntry,
      deleteEntry,
      resetDay,
      setDailyGoal,
      updateGlassPreset,
      setReminderSettings,
      setCompactMode,
      setOnboardingCompleted,
      deleteAllEntries,
      resetAllData,
    }),
    [
      appData,
      addEntry,
      updateEntry,
      deleteEntry,
      resetDay,
      setDailyGoal,
      updateGlassPreset,
      setReminderSettings,
      setCompactMode,
      setOnboardingCompleted,
      deleteAllEntries,
      resetAllData,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    // Safe fallback so components never crash if used outside the provider.
    return {
      appData: getDefaultAppData(),
      addEntry: () => false,
      updateEntry: () => false,
      deleteEntry: () => {},
      resetDay: () => {},
      setDailyGoal: () => false,
      updateGlassPreset: () => false,
      setReminderSettings: () => {},
      setCompactMode: () => {},
      setOnboardingCompleted: () => {},
      deleteAllEntries: () => {},
      resetAllData: () => {},
    };
  }
  return ctx;
}
