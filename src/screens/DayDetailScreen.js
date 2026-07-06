// Full detail for one day: summary, period summaries, entry list, reset day.

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, getPeriodColors } from '../theme';
import { PERIODS } from '../constants';
import { useApp } from '../context/AppContext';
import { getDailySummary, sortEntriesByTime } from '../logic';
import { todayStr, isValidDateStr, formatDateLabel, formatMl } from '../utils';
import DaySummaryBar from '../components/DaySummaryBar';
import ProgressStrip from '../components/ProgressStrip';
import EntryRow from '../components/EntryRow';

export default function DayDetailScreen({ navigation, route }) {
  const { appData, deleteEntry, resetDay } = useApp();
  const params = route?.params ?? {};
  const date = isValidDateStr(params?.date) ? params.date : todayStr();

  const entries = appData?.entries ?? [];
  const summary = getDailySummary(entries, date, appData?.settings?.dailyGoalMl);
  const dayEntries = sortEntriesByTime(entries.filter((item) => item?.date === date));

  const confirmDeleteEntry = (entry) => {
    Alert.alert('Delete entry?', 'This will remove this water entry.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteEntry(entry?.id) },
    ]);
  };

  const confirmResetDay = () => {
    Alert.alert('Reset this day?', 'This will remove all water entries for the selected day.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => resetDay(date) },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.dateLabel}>{formatDateLabel(date)}</Text>
      <DaySummaryBar summary={summary} />

      <Text style={styles.sectionTitle}>Periods</Text>
      {PERIODS.map((period) => {
        const pc = getPeriodColors(period.key);
        const periodSummary = summary?.periods?.find?.((p) => p?.period === period.key);
        return (
          <View
            key={period.key}
            style={[styles.periodRow, { backgroundColor: pc.bg, borderColor: pc.border }]}
          >
            <View style={styles.periodRowTop}>
              <Text style={[styles.periodLabel, { color: pc.text }]}>
                {period.label}
                <Text style={[styles.periodRange, { color: pc.sub }]}>  {period.range}</Text>
              </Text>
              <Text style={[styles.periodTotal, { color: pc.text }]}>
                {formatMl(periodSummary?.totalMl)} · {periodSummary?.entriesCount ?? 0}
              </Text>
            </View>
            <ProgressStrip
              percent={periodSummary?.sharePercent ?? 0}
              trackColor={pc.strip}
              fillColor={pc.accent}
              height={6}
            />
          </View>
        );
      })}

      <Text style={styles.sectionTitle}>Entries</Text>
      <View style={styles.entriesCard}>
        {dayEntries.length === 0 ? (
          <Text style={styles.noEntriesText}>No entries for this day.</Text>
        ) : (
          dayEntries.map((entry) => (
            <EntryRow
              key={entry?.id ?? Math.random().toString(36)}
              entry={entry}
              onEdit={(item) => navigation?.navigate?.('EntryEdit', { entryId: item?.id })}
              onDelete={confirmDeleteEntry}
            />
          ))
        )}
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation?.navigate?.('EntryEdit', { date })}
      >
        <Text style={styles.addButtonText}>Add Entry</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.resetButton} onPress={confirmResetDay}>
        <Text style={styles.resetButtonText}>Reset Day</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 18,
    paddingBottom: 32,
  },
  dateLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: 8,
    marginBottom: 8,
  },
  periodRow: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  periodRowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  periodLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  periodRange: {
    fontSize: 11,
    fontWeight: '400',
  },
  periodTotal: {
    fontSize: 12,
    fontWeight: '600',
  },
  entriesCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 14,
  },
  noEntriesText: {
    fontSize: 13,
    color: colors.subtext,
    paddingVertical: 12,
  },
  addButton: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  resetButton: {
    borderWidth: 1.5,
    borderColor: colors.danger,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  resetButtonText: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: '700',
  },
});
