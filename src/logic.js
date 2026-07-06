// Period summaries, daily summaries, history and in-app reminder logic.

import { PERIODS, DEFAULT_GOAL_ML, MAX_GOAL_ML } from './constants';
import { isValidDateStr, safeNumber, timeSortValue } from './utils';

export function safeGoalMl(goalValue) {
  const goal = safeNumber(goalValue, DEFAULT_GOAL_ML);
  if (!(goal > 0) || goal > MAX_GOAL_ML) return DEFAULT_GOAL_ML;
  return Math.round(goal);
}

export function getEntriesForDay(entries, date) {
  const list = Array.isArray(entries) ? entries : [];
  if (!isValidDateStr(date)) return [];
  return list.filter((item) => item?.date === date);
}

export function getEntriesForPeriod(entries, date, periodKey) {
  return getEntriesForDay(entries, date).filter((item) => item?.period === periodKey);
}

export function sumEntries(list) {
  const safeList = Array.isArray(list) ? list : [];
  return safeList.reduce((sum, item) => sum + Math.max(0, safeNumber(item?.amountMl, 0)), 0);
}

export function sortEntriesByTime(list) {
  const safeList = Array.isArray(list) ? list : [];
  return [...safeList].sort((a, b) => timeSortValue(a?.time) - timeSortValue(b?.time));
}

export function getPeriodSummaries(entries, date, goalMl) {
  const goal = safeGoalMl(goalMl);
  const dayEntries = getEntriesForDay(entries, date);
  return PERIODS.map((period) => {
    const periodEntries = dayEntries.filter((item) => item?.period === period.key);
    const totalMl = sumEntries(periodEntries);
    return {
      period: period.key,
      label: period.label,
      startTime: period.startTime,
      endTime: period.endTime,
      totalMl,
      entriesCount: periodEntries.length,
      sharePercent: goal > 0 ? Math.round((totalMl / goal) * 100) : 0,
    };
  });
}

export function getDailySummary(entries, date, goalMl) {
  const goal = safeGoalMl(goalMl);
  const dayEntries = getEntriesForDay(entries, date);
  const totalMl = sumEntries(dayEntries);
  const progressPercent = goal > 0 ? Math.round((totalMl / goal) * 100) : 0;
  return {
    date: isValidDateStr(date) ? date : '',
    totalMl,
    goalMl: goal,
    progressPercent,
    entriesCount: dayEntries.length,
    reachedGoal: totalMl >= goal,
    remainingMl: Math.max(0, goal - totalMl),
    periods: getPeriodSummaries(entries, date, goal),
  };
}

// Unique dates with entries, newest first.
export function getHistoryDates(entries) {
  const list = Array.isArray(entries) ? entries : [];
  const dates = new Set();
  list.forEach((item) => {
    if (isValidDateStr(item?.date)) dates.add(item.date);
  });
  return Array.from(dates).sort((a, b) => (a < b ? 1 : -1));
}

function minutesOfDay(date) {
  const d = date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  return d.getHours() * 60 + d.getMinutes();
}

// Gentle in-app reminder for a period card. Returns a message string or null.
// Reminders exist only inside the app while it is open. No system notifications.
export function getReminderMessage(periodKey, dailySummary, reminderSettings, now) {
  const reminders = reminderSettings ?? {};
  if (reminders.enabled !== true) return null;
  const summary = dailySummary ?? { totalMl: 0, progressPercent: 0, reachedGoal: false };
  const mins = minutesOfDay(now);
  const hour = Math.floor(mins / 60);

  if (periodKey === 'morning') {
    if (reminders.morningEnabled !== true) return null;
    if (summary.totalMl === 0 && mins >= 10 * 60 && hour < 12) {
      return 'Morning is almost over. Add any drinks you had.';
    }
    return null;
  }
  if (periodKey === 'afternoon') {
    if (reminders.afternoonEnabled !== true) return null;
    if (summary.progressPercent < 40 && mins >= 15 * 60 && hour < 17) {
      return 'You can add your afternoon drinks here.';
    }
    return null;
  }
  if (periodKey === 'evening') {
    if (reminders.eveningEnabled !== true) return null;
    if (summary.progressPercent < 70 && mins >= 19 * 60 && hour < 21) {
      return 'Evening card is ready for anything you missed.';
    }
    return null;
  }
  if (periodKey === 'night') {
    if (reminders.nightEnabled !== true) return null;
    if (!summary.reachedGoal && (hour >= 21 || hour < 6)) {
      return 'Review your day and add any drinks you forgot.';
    }
    return null;
  }
  return null;
}
