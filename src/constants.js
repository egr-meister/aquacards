// Core constants and default data for AquaCards.

export const PERIOD_KEYS = ['morning', 'afternoon', 'evening', 'night'];

export const PERIODS = [
  {
    key: 'morning',
    label: 'Morning',
    range: '06:00–11:59',
    startTime: '06:00',
    endTime: '11:59',
  },
  {
    key: 'afternoon',
    label: 'Afternoon',
    range: '12:00–16:59',
    startTime: '12:00',
    endTime: '16:59',
  },
  {
    key: 'evening',
    label: 'Evening',
    range: '17:00–20:59',
    startTime: '17:00',
    endTime: '20:59',
  },
  {
    key: 'night',
    label: 'Night',
    range: '21:00–05:59',
    startTime: '21:00',
    endTime: '05:59',
  },
];

export function getPeriodConfig(periodKey) {
  return PERIODS.find((p) => p.key === periodKey) ?? PERIODS[0];
}

export const DEFAULT_GOAL_ML = 2000;
export const MAX_GOAL_ML = 10000;
export const MAX_ENTRY_ML = 5000;
export const MAX_PRESET_ML = 5000;

export const DEFAULT_GLASS_PRESETS = [
  {
    id: 'small_glass',
    name: 'Small Glass',
    amountMl: 150,
    updatedAt: '',
  },
  {
    id: 'regular_glass',
    name: 'Regular Glass',
    amountMl: 250,
    updatedAt: '',
  },
  {
    id: 'large_bottle',
    name: 'Large Bottle',
    amountMl: 500,
    updatedAt: '',
  },
];

export const PRESET_IDS = ['small_glass', 'regular_glass', 'large_bottle'];

export const DEFAULT_REMINDER_SETTINGS = {
  enabled: true,
  morningEnabled: true,
  afternoonEnabled: true,
  eveningEnabled: true,
  nightEnabled: true,
};

export const DEFAULT_SETTINGS = {
  onboardingCompleted: false,
  dailyGoalMl: DEFAULT_GOAL_ML,
  compactMode: false,
  glassPresets: DEFAULT_GLASS_PRESETS,
  reminders: DEFAULT_REMINDER_SETTINGS,
};

export const SOURCE_LABELS = {
  small_glass: 'Small glass',
  regular_glass: 'Regular glass',
  large_bottle: 'Large bottle',
  custom: 'Custom',
};

export const VALID_SOURCES = ['small_glass', 'regular_glass', 'large_bottle', 'custom'];

export const MANUAL_TRACKING_DISCLAIMER =
  'AquaCards is a manual water tracker. It does not detect drinking automatically and does not connect to Health Connect, Google Fit, sensors, or wearable devices.';

export const PRIVACY_NOTE =
  'AquaCards stores water entries, goals, glass presets, reminders, history, journal data, and settings only on this device. No account, no ads, no analytics, no internet connection, no sensors, no Google Fit, no Health Connect, no wearable integration, and no notification permission.';

export const REMINDER_POLICY_NOTE =
  'These are in-app reminder cards only. They do not send phone notifications.';
