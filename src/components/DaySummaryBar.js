// Compact full-day summary. Secondary to the four period cards.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProgressStrip from './ProgressStrip';
import { colors } from '../theme';
import { formatMl, safeNumber } from '../utils';

export default function DaySummaryBar({ summary }) {
  const totalMl = safeNumber(summary?.totalMl, 0);
  const goalMl = Math.max(1, safeNumber(summary?.goalMl, 2000));
  const remainingMl = Math.max(0, goalMl - totalMl);
  const percent = safeNumber(summary?.progressPercent, 0);
  const reached = summary?.reachedGoal === true;

  return (
    <View style={[styles.container, reached && styles.containerReached]}>
      <View style={styles.topRow}>
        <Text style={styles.mainText}>
          Today: <Text style={styles.strong}>{formatMl(totalMl)}</Text>
          <Text style={styles.dim}>  of  </Text>
          <Text style={styles.strong}>{formatMl(goalMl)}</Text>
        </Text>
        {reached ? (
          <View style={styles.reachedChip}>
            <Text style={styles.reachedChipText}>Goal reached</Text>
          </View>
        ) : (
          <Text style={styles.percentText}>{percent}%</Text>
        )}
      </View>
      <ProgressStrip
        percent={percent}
        trackColor={colors.aqua}
        fillColor={reached ? colors.success : colors.teal}
        height={9}
      />
      <Text style={styles.subText}>
        {reached
          ? 'Nice and steady. Your daily goal is complete.'
          : `${formatMl(remainingMl)} left  ·  ${percent}% complete`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  containerReached: {
    borderColor: colors.success,
    backgroundColor: colors.successSoft,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  mainText: {
    fontSize: 14,
    color: colors.text,
  },
  strong: {
    fontWeight: '700',
    color: colors.text,
  },
  dim: {
    color: colors.subtext,
  },
  percentText: {
    fontSize: 14,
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
    fontSize: 12,
    fontWeight: '700',
  },
  subText: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 7,
  },
});
