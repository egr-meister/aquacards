// History: a collection of past day cards with four mini period bars.

import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { useApp } from '../context/AppContext';
import { getDailySummary, getHistoryDates } from '../logic';
import { formatDateLabel, formatMl, isToday } from '../utils';
import MiniPeriodBars from '../components/MiniPeriodBars';

export default function HistoryScreen({ navigation }) {
  const { appData } = useApp();
  const entries = appData?.entries ?? [];
  const goalMl = appData?.settings?.dailyGoalMl;
  const dates = getHistoryDates(entries);

  const renderDayCard = ({ item: date }) => {
    const summary = getDailySummary(entries, date, goalMl);
    return (
      <TouchableOpacity
        style={styles.dayCard}
        onPress={() => navigation?.navigate?.('DayDetail', { date })}
      >
        <View style={styles.cardTopRow}>
          <View>
            <Text style={styles.cardDate}>
              {formatDateLabel(date)}
              {isToday(date) ? '  (today)' : ''}
            </Text>
            <Text style={styles.cardMeta}>
              {formatMl(summary?.totalMl)} of {formatMl(summary?.goalMl)} ·{' '}
              {summary?.entriesCount ?? 0} entries
            </Text>
          </View>
          {summary?.reachedGoal === true ? (
            <View style={styles.reachedChip}>
              <Text style={styles.reachedChipText}>Goal reached</Text>
            </View>
          ) : (
            <Text style={styles.percentText}>{summary?.progressPercent ?? 0}%</Text>
          )}
        </View>
        <MiniPeriodBars periodSummaries={summary?.periods} />
        <Text style={styles.openHint}>Open day →</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.screen}>
      {dates.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No card history yet.</Text>
          <Text style={styles.emptyText}>
            Days with water entries will appear here as past day cards.
          </Text>
        </View>
      ) : (
        <FlatList
          data={dates}
          keyExtractor={(item) => String(item)}
          renderItem={renderDayCard}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: 18,
    paddingBottom: 32,
  },
  dayCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardDate: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  cardMeta: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 3,
  },
  percentText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.teal,
  },
  reachedChip: {
    backgroundColor: colors.success,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  reachedChipText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  openHint: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.teal,
    marginTop: 10,
  },
  emptyState: {
    margin: 18,
    backgroundColor: colors.aqua,
    borderRadius: 14,
    padding: 18,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  emptyText: {
    fontSize: 13,
    color: colors.subtext,
    marginTop: 4,
  },
});
