// AquaCards visual theme: "Soft Daily Water Cards"
// Calm, organized, fresh, practical. No neon, no heavy gradients.

export const colors = {
  background: '#FBF9F3', // warm white
  surface: '#FFFFFF',
  aqua: '#DFF2EF', // pale aqua
  aquaDeep: '#BFE3DD',
  teal: '#3E8E8C', // muted teal controls
  tealDark: '#2E6B6A',
  text: '#2E4057', // deep blue-gray
  subtext: '#69788A',
  divider: '#E6E2D6', // soft gray dividers
  success: '#3E8E5A',
  successSoft: '#E3F2E7',
  danger: '#B4554E',
  dangerSoft: '#F7E9E8',
  reminderBg: '#FFF8E9',
  reminderBorder: '#EBDDB6',
};

// Per-period tints: morning sunrise, afternoon sky, evening lavender, night navy.
export const periodColors = {
  morning: {
    bg: '#FCF3DB',
    border: '#EDD9A3',
    accent: '#D9A62E',
    text: '#5C4715',
    sub: '#8A6F33',
    strip: '#F0E4C2',
  },
  afternoon: {
    bg: '#E4F1FB',
    border: '#BBDCF2',
    accent: '#3F87C5',
    text: '#1E4E77',
    sub: '#4A7195',
    strip: '#CCE3F4',
  },
  evening: {
    bg: '#EDE8F7',
    border: '#D2C8EA',
    accent: '#7B68B5',
    text: '#42356B',
    sub: '#6A5E8E',
    strip: '#DCD4EE',
  },
  night: {
    bg: '#22304F',
    border: '#3A4A6E',
    accent: '#8FB4E3',
    text: '#EAF0FA',
    sub: '#AFC1DC',
    strip: '#33436A',
  },
};

export function getPeriodColors(periodKey) {
  return periodColors?.[periodKey] ?? periodColors.morning;
}
