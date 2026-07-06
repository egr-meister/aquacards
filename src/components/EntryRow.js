// One water entry row used in journal and day detail lists.

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { SOURCE_LABELS } from '../constants';
import { formatMl } from '../utils';

export default function EntryRow({ entry, onEdit, onDelete }) {
  if (!entry) return null;
  const sourceLabel = SOURCE_LABELS?.[entry?.source] ?? 'Custom';
  const label = typeof entry?.label === 'string' && entry.label.length > 0 ? entry.label : null;
  return (
    <View style={styles.row}>
      <View style={styles.dot} />
      <View style={styles.info}>
        <Text style={styles.amount}>
          {formatMl(entry?.amountMl)}
          <Text style={styles.time}>  ·  {entry?.time ?? '--:--'}</Text>
        </Text>
        <Text style={styles.meta}>
          {sourceLabel}
          {label ? `  ·  ${label}` : ''}
        </Text>
      </View>
      <TouchableOpacity style={styles.actionButton} onPress={() => onEdit?.(entry)}>
        <Text style={styles.actionText}>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionButton} onPress={() => onDelete?.(entry)}>
        <Text style={[styles.actionText, styles.deleteText]}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.aquaDeep,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  time: {
    fontSize: 13,
    fontWeight: '400',
    color: colors.subtext,
  },
  meta: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 2,
  },
  actionButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.teal,
  },
  deleteText: {
    color: colors.danger,
  },
});
