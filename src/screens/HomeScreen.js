// AquaCards home: compact header + compact day summary + four period cards.
// The period cards are the main UI, not a generic counter or dashboard.

import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../theme';
import { PERIODS, DEFAULT_GLASS_PRESETS } from '../constants';
import { useApp } from '../context/AppContext';
import { getDailySummary, getReminderMessage } from '../logic';
import { todayStr, nowTimeStr, getCurrentPeriod, formatDateLabel } from '../utils';
import PeriodCard from '../components/PeriodCard';
import DaySummaryBar from '../components/DaySummaryBar';

export default function HomeScreen({ navigation }) {
  const { appData, addEntry } = useApp();
  const [clock, setClock] = useState(() => new Date());

  // Refresh "now" whenever the screen regains focus so the highlighted
  // card and in-app reminders stay accurate while the app is open.
  useFocusEffect(
    useCallback(() => {
      setClock(new Date());
    }, [])
  );

  const entries = appData?.entries ?? [];
  const settings = appData?.settings ?? {};
  const glassPresets = settings?.glassPresets ?? DEFAULT_GLASS_PRESETS;
  const compact = settings?.compactMode === true;
  const date = todayStr(clock);
  const summary = getDailySummary(entries, date, settings?.dailyGoalMl);
  const currentPeriod = getCurrentPeriod(clock);

  const quickAdd = (periodKey, preset) => {
    addEntry({
      date: todayStr(),
      time: nowTimeStr(),
      period: periodKey,
      amountMl: preset?.amountMl,
      label: '',
      source: preset?.id ?? 'custom',
    });
    setClock(new Date());
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>AquaCards</Text>
          <Text style={styles.appSubtitle}>Manual water tracker</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerChip}
            onPress={() => navigation?.navigate?.('Journal', { date })}
          >
            <Text style={styles.headerChipText}>Journal</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerChip}
            onPress={() => navigation?.navigate?.('History')}
          >
            <Text style={styles.headerChipText}>History</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.headerChip, styles.settingsChip]}
            onPress={() => navigation?.navigate?.('Settings')}
          >
            <Text style={styles.settingsChipText}>⚙</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.dateLabel}>{formatDateLabel(date)}</Text>
        <DaySummaryBar summary={summary} />
        <Text style={styles.tagline}>Add drinks to the right part of your day</Text>

        {summary.entriesCount === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No drinks added today.</Text>
            <Text style={styles.emptyText}>Start with the card that matches your day.</Text>
          </View>
        )}

        {PERIODS.map((period) => {
          const periodSummary =
            summary?.periods?.find?.((p) => p?.period === period.key) ?? null;
          const isCurrent = currentPeriod === period.key;
          const reminderText = isCurrent
            ? getReminderMessage(period.key, summary, settings?.reminders, clock)
            : null;
          return (
            <PeriodCard
              key={period.key}
              period={period}
              summary={periodSummary}
              presets={glassPresets}
              isCurrent={isCurrent}
              reminderText={reminderText}
              compact={compact}
              onQuickAdd={(preset) => quickAdd(period.key, preset)}
              onCustomAdd={() =>
                navigation?.navigate?.('CustomAmount', { period: period.key, date })
              }
            />
          );
        })}

        <Text style={styles.footerNote}>
          Water entries are added manually. Reminders appear only inside the app.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 8,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  appSubtitle: {
    fontSize: 12,
    color: colors.subtext,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  headerChip: {
    borderWidth: 1,
    borderColor: colors.aquaDeep,
    backgroundColor: colors.aqua,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  headerChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.tealDark,
  },
  settingsChip: {
    paddingHorizontal: 9,
  },
  settingsChipText: {
    fontSize: 14,
    color: colors.tealDark,
  },
  scroll: {
    paddingHorizontal: 18,
    paddingBottom: 28,
  },
  dateLabel: {
    fontSize: 13,
    color: colors.subtext,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 13,
    color: colors.subtext,
    marginBottom: 12,
  },
  emptyState: {
    backgroundColor: colors.aqua,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  emptyText: {
    fontSize: 13,
    color: colors.subtext,
    marginTop: 2,
  },
  footerNote: {
    fontSize: 11,
    color: colors.subtext,
    textAlign: 'center',
    marginTop: 6,
  },
});
