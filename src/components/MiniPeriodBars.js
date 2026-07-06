// Four tiny period bars used in history day cards.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PERIODS } from '../constants';
import { getPeriodColors, colors } from '../theme';
import { safeNumber } from '../utils';

export default function MiniPeriodBars({ periodSummaries }) {
  const list = Array.isArray(periodSummaries) ? periodSummaries : [];
  const maxTotal = Math.max(1, ...list.map((p) => safeNumber(p?.totalMl, 0)));
  return (
    <View style={styles.row}>
      {PERIODS.map((period) => {
        const summary = list.find((p) => p?.period === period.key);
        const total = safeNumber(summary?.totalMl, 0);
        const heightPercent = Math.max(4, Math.round((total / maxTotal) * 100));
        const pc = getPeriodColors(period.key);
        return (
          <View key={period.key} style={styles.item}>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  { height: `${heightPercent}%`, backgroundColor: pc.accent },
                ]}
              />
            </View>
            <Text style={styles.label}>{period.label.slice(0, 1)}</Text>
            <Text style={styles.value}>{total}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
  item: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    height: 36,
    width: 14,
    borderRadius: 6,
    backgroundColor: colors.aqua,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.subtext,
    marginTop: 4,
  },
  value: {
    fontSize: 10,
    color: colors.subtext,
  },
});
