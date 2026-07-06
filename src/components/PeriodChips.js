// Horizontal period selector chips (Morning / Afternoon / Evening / Night).

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { PERIODS } from '../constants';
import { getPeriodColors } from '../theme';

export default function PeriodChips({ selected, onSelect }) {
  return (
    <View style={styles.row}>
      {PERIODS.map((period) => {
        const pc = getPeriodColors(period.key);
        const isSelected = selected === period.key;
        return (
          <TouchableOpacity
            key={period.key}
            style={[
              styles.chip,
              { backgroundColor: pc.bg, borderColor: isSelected ? pc.accent : pc.border },
              isSelected && styles.chipSelected,
            ]}
            onPress={() => onSelect?.(period.key)}
          >
            <Text style={[styles.chipText, { color: pc.text }]}>{period.label}</Text>
            <Text style={[styles.chipRange, { color: pc.sub }]}>{period.range}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: '46%',
    flexGrow: 1,
  },
  chipSelected: {
    borderWidth: 2.5,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '700',
  },
  chipRange: {
    fontSize: 12,
    marginTop: 2,
  },
});
