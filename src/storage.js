// AsyncStorage persistence with defensive sanitizing.
// The app must survive empty storage, missing fields and corrupted JSON.

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  DEFAULT_SETTINGS,
  DEFAULT_GLASS_PRESETS,
  DEFAULT_REMINDER_SETTINGS,
  DEFAULT_GOAL_ML,
  MAX_GOAL_ML,
  MAX_ENTRY_ML,
  PRESET_IDS,
  VALID_SOURCES,
} from './constants';
import { isValidDateStr, isValidTimeStr, isValidPeriod, safeNumber } from './utils';

const STORAGE_KEY = '@aquacards:data:v1';

export function getDefaultAppData() {
  return {
    entries: [],
    settings: {
      ...DEFAULT_SETTINGS,
      glassPresets: DEFAULT_GLASS_PRESETS.map((p) => ({ ...p })),
      reminders: { ...DEFAULT_REMINDER_SETTINGS },
    },
  };
}

function sanitizeEntry(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = typeof raw.id === 'string' && raw.id.length > 0 ? raw.id : null;
  const date = isValidDateStr(raw.date) ? raw.date : null;
  const time = isValidTimeStr(raw.time) ? raw.time : null;
  const period = isValidPeriod(raw.period) ? raw.period : null;
  const amountMl = safeNumber(raw.amountMl, 0);
  if (!id || !date || !time || !period) return null;
  if (!(amountMl > 0) || amountMl > MAX_ENTRY_ML) return null;
  const source = VALID_SOURCES.includes(raw.source) ? raw.source : 'custom';
  return {
    id,
    date,
    time,
    period,
    amountMl: Math.round(amountMl),
    label: typeof raw.label === 'string' ? raw.label : '',
    source,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : '',
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : '',
  };
}

function sanitizePresets(rawPresets) {
  const list = Array.isArray(rawPresets) ? rawPresets : [];
  return DEFAULT_GLASS_PRESETS.map((defaultPreset) => {
    const found = list.find((p) => p?.id === defaultPreset.id);
    if (!found || typeof found !== 'object') return { ...defaultPreset };
    const amount = safeNumber(found.amountMl, defaultPreset.amountMl);
    const validAmount = amount > 0 && amount <= 5000 ? Math.round(amount) : defaultPreset.amountMl;
    const name =
      typeof found.name === 'string' && found.name.trim().length > 0
        ? found.name.trim()
        : defaultPreset.name;
    return {
      id: defaultPreset.id,
      name,
      amountMl: validAmount,
      updatedAt: typeof found.updatedAt === 'string' ? found.updatedAt : '',
    };
  });
}

function sanitizeReminders(raw) {
  const base = { ...DEFAULT_REMINDER_SETTINGS };
  if (!raw || typeof raw !== 'object') return base;
  return {
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : base.enabled,
    morningEnabled:
      typeof raw.morningEnabled === 'boolean' ? raw.morningEnabled : base.morningEnabled,
    afternoonEnabled:
      typeof raw.afternoonEnabled === 'boolean' ? raw.afternoonEnabled : base.afternoonEnabled,
    eveningEnabled:
      typeof raw.eveningEnabled === 'boolean' ? raw.eveningEnabled : base.eveningEnabled,
    nightEnabled: typeof raw.nightEnabled === 'boolean' ? raw.nightEnabled : base.nightEnabled,
  };
}

function sanitizeSettings(raw) {
  const base = getDefaultAppData().settings;
  if (!raw || typeof raw !== 'object') return base;
  const goal = safeNumber(raw.dailyGoalMl, DEFAULT_GOAL_ML);
  const validGoal = goal > 0 && goal <= MAX_GOAL_ML ? Math.round(goal) : DEFAULT_GOAL_ML;
  return {
    onboardingCompleted: raw.onboardingCompleted === true,
    dailyGoalMl: validGoal,
    compactMode: raw.compactMode === true,
    glassPresets: sanitizePresets(raw.glassPresets),
    reminders: sanitizeReminders(raw.reminders),
  };
}

export function sanitizeAppData(raw) {
  if (!raw || typeof raw !== 'object') return getDefaultAppData();
  const rawEntries = Array.isArray(raw.entries) ? raw.entries : [];
  const entries = rawEntries.map(sanitizeEntry).filter((e) => e !== null);
  return {
    entries,
    settings: sanitizeSettings(raw.settings),
  };
}

export async function loadAppData() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultAppData();
    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (parseError) {
      // Corrupted JSON: fall back to defaults instead of crashing.
      return getDefaultAppData();
    }
    return sanitizeAppData(parsed);
  } catch (error) {
    return getDefaultAppData();
  }
}

export async function saveAppData(data) {
  try {
    const safe = sanitizeAppData(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
  } catch (error) {
    // Storage write failures must never crash the app.
  }
}

export async function clearAppData() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // Ignore; nothing else to do safely.
  }
}
