// The main AquaCards UI element: one time-of-day water card.
// Shows period name, range, total, entries, share of daily goal,
// quick add preset chips, custom add shortcut, progress strip and
// an optional gentle in-app reminder.

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import ProgressStrip from './ProgressStrip';
import { getPeriodColors } from '../theme';
import { formatMl, safeNumber } from '../utils';

export default function PeriodCard({
  period, // { key, label, range }
  summary, // PeriodSummary
  presets, // GlassPreset[]
  isCurrent,
  reminderText,
  compact,
  onQuickAdd, // (preset) => void
  onCustomAdd, // () => void
}) {
  const pc = getPeriodColors(period?.key);
  const totalMl = safeNumber(summary?.totalMl, 0);
  const entriesCount = safeNumber(summary?.entriesCount, 0);
  const sharePercent = safeNumber(summary?.sharePercent, 0);
  const safePresets = Array.isArray(presets) ? presets : [];

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: pc.bg, borderColor: isCurrent ? pc.accent : pc.border },
        isCurrent && styles.cardCurrent,
        compact && styles.cardCompact,
      ]}
    >
      <View style={styles.headerRow}>
        <View style={styles.titleWrap}>
          <View style={[styles.periodDot, { backgroundColor: pc.accent }]} />
          <View>
            <Text style={[styles.title, { color: pc.text }]}>{period?.label ?? ''}</Text>
            {!compact && <Text style={[styles.range, { color: pc.sub }]}>{period?.range ?? ''}</Text>}
          </View>
        </View>
        <View style={styles.totalWrap}>
          <Text style={[styles.total, { color: pc.text }]}>{formatMl(totalMl)}</Text>
          {isCurrent && (
            <View style={[styles.nowChip, { backgroundColor: pc.accent }]}>
              <Text style={styles.nowChipText}>Now</Text>
            </View>
          )}
        </View>
      </View>

      <Text style={[styles.meta, { color: pc.sub }]}>
        {entriesCount === 1 ? '1 entry' : `${entriesCount} entries`}
        {'  ·  '}
        {sharePercent}% of daily goal
      </Text>

      <View style={styles.stripWrap}>
        <ProgressStrip
          percent={sharePercent}
          trackColor={pc.strip}
          fillColor={pc.accent}
          height={compact ? 5 : 7}
        />
      </View>

      {!compact && reminderText ? (
        <View style={[styles.reminder, { borderColor: pc.border }]}>
          <Text style={[styles.reminderText, { color: pc.text }]}>{reminderText}</Text>
        </View>
      ) : null}

      <View style={styles.buttonsRow}>
        {safePresets.map((preset) => (
          <TouchableOpacity
            key={preset?.id ?? Math.random().toString(36)}
            style={[styles.presetChip, { borderColor: pc.accent }]}
            onPress={() => onQuickAdd?.(preset)}
          >
            <Text style={[styles.presetChipText, { color: pc.text }]}>
              {compact
                ? `+${safeNumber(preset?.amountMl, 0)}`
                : `${preset?.name ?? 'Glass'} +${safeNumber(preset?.amountMl, 0)}`}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={[styles.presetChip, styles.customChip, { backgroundColor: pc.accent, borderColor: pc.accent }]}
          onPress={() => onCustomAdd?.()}
        >
          <Text style={styles.customChipText}>Custom</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  cardCurrent: {
    borderWidth: 2.5,
  },
  cardCompact: {
    padding: 12,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  periodDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  range: {
    fontSize: 12,
    marginTop: 1,
  },
  totalWrap: {
    alignItems: 'flex-end',
    gap: 4,
  },
  total: {
    fontSize: 17,
    fontWeight: '700',
  },
  nowChip: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  nowChipText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    marginTop: 8,
  },
  stripWrap: {
    marginTop: 8,
  },
  reminder: {
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 12,
    borderStyle: 'dashed',
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  reminderText: {
    fontSize: 13,
    lineHeight: 18,
  },
  buttonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  presetChip: {
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 10,
  },
  presetChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  customChip: {},
  customChipText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
