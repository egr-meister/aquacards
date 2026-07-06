// Daily journal: entries grouped under period headers, like a day notebook.

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, getPeriodColors } from '../theme';
import { PERIODS } from '../constants';
import { useApp } from '../context/AppContext';
import { getDailySummary, sortEntriesByTime } from '../logic';
import { todayStr, isValidDateStr, formatDateLabel, formatMl } from '../utils';
import EntryRow from '../components/EntryRow';

export default function JournalScreen({ navigation, route }) {
  const { appData, deleteEntry } = useApp();
  const params = route?.params ?? {};
  const date = isValidDateStr(params?.date) ? params.date : todayStr();

  const entries = appData?.entries ?? [];
  const summary = getDailySummary(entries, date, appData?.settings?.dailyGoalMl);
  const dayEntries = entries.filter((item) => item?.date === date);

  const confirmDelete = (entry) => {
    Alert.alert('Delete entry?', 'This will remove this water entry.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteEntry(entry?.id) },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.dateLabel}>{formatDateLabel(date)}</Text>
      <Text style={styles.totalLabel}>
        Day total: {formatMl(summary?.totalMl)} · {summary?.entriesCount ?? 0} entries
      </Text>

      {dayEntries.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No journal entries for this day.</Text>
        </View>
      )}

      {PERIODS.map((period) => {
        const pc = getPeriodColors(period.key);
        const periodSummary = summary?.periods?.find?.((p) => p?.period === period.key);
        const periodEntries = sortEntriesByTime(
          dayEntries.filter((item) => item?.period === period.key)
        );
        return (
          <View
            key={period.key}
            style={[styles.group, { borderColor: pc.border, backgroundColor: colors.surface }]}
          >
            <View style={[styles.groupHeader, { backgroundColor: pc.bg }]}>
              <View style={styles.groupTitleWrap}>
                <View style={[styles.groupDot, { backgroundColor: pc.accent }]} />
                <Text style={[styles.groupTitle, { color: pc.text }]}>{period.label}</Text>
                <Text style={[styles.groupRange, { color: pc.sub }]}>{period.range}</Text>
              </View>
              <Text style={[styles.groupTotal, { color: pc.text }]}>
                {formatMl(periodSummary?.totalMl)} ·{' '}
                {periodSummary?.entriesCount === 1
                  ? '1 entry'
                  : `${periodSummary?.entriesCount ?? 0} entries`}
              </Text>
            </View>
            <View style={styles.groupBody}>
              {periodEntries.length === 0 ? (
                <Text style={styles.noEntriesText}>No entries in this period.</Text>
              ) : (
                periodEntries.map((entry) => (
                  <EntryRow
                    key={entry?.id ?? Math.random().toString(36)}
                    entry={entry}
                    onEdit={(item) =>
                      navigation?.navigate?.('EntryEdit', { entryId: item?.id })
                    }
                    onDelete={confirmDelete}
                  />
                ))
              )}
            </View>
          </View>
        );
      })}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation?.navigate?.('EntryEdit', { date })}
      >
        <Text style={styles.addButtonText}>Add Entry</Text>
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
  },
  totalLabel: {
    fontSize: 13,
    color: colors.subtext,
    marginTop: 2,
    marginBottom: 14,
  },
  emptyState: {
    backgroundColor: colors.aqua,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  emptyText: {
    fontSize: 14,
    color: colors.text,
  },
  group: {
    borderWidth: 1.5,
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  groupTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  groupDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  groupTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  groupRange: {
    fontSize: 11,
  },
  groupTotal: {
    fontSize: 12,
    fontWeight: '600',
  },
  groupBody: {
    paddingHorizontal: 12,
    paddingBottom: 6,
  },
  noEntriesText: {
    fontSize: 13,
    color: colors.subtext,
    paddingVertical: 10,
  },
  addButton: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
