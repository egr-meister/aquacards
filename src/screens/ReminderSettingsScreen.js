// In-app reminder settings. These never send system notifications.

import React from 'react';
import { View, Text, Switch, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { DEFAULT_REMINDER_SETTINGS, REMINDER_POLICY_NOTE } from '../constants';
import { useApp } from '../context/AppContext';

const ROWS = [
  { key: 'morningEnabled', label: 'Morning reminder', hint: 'Shown after 10:00 if nothing is logged yet.' },
  { key: 'afternoonEnabled', label: 'Afternoon reminder', hint: 'Shown after 15:00 if progress is below 40%.' },
  { key: 'eveningEnabled', label: 'Evening reminder', hint: 'Shown after 19:00 if progress is below 70%.' },
  { key: 'nightEnabled', label: 'Night reminder', hint: 'Shown after 21:00 if the goal is not reached.' },
];

export default function ReminderSettingsScreen() {
  const { appData, setReminderSettings } = useApp();
  const reminders = appData?.settings?.reminders ?? DEFAULT_REMINDER_SETTINGS;
  const enabled = reminders?.enabled === true;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.policyCard}>
        <Text style={styles.policyText}>{REMINDER_POLICY_NOTE}</Text>
      </View>

      <View style={styles.rowCard}>
        <View style={styles.rowText}>
          <Text style={styles.rowLabel}>Reminders enabled</Text>
          <Text style={styles.rowHint}>Master switch for all in-app reminder cards.</Text>
        </View>
        <Switch
          value={enabled}
          onValueChange={(value) => setReminderSettings({ enabled: value })}
          trackColor={{ false: colors.divider, true: colors.aquaDeep }}
          thumbColor={enabled ? colors.teal : '#f4f3f4'}
        />
      </View>

      {ROWS.map((row) => {
        const value = reminders?.[row.key] === true;
        return (
          <View key={row.key} style={[styles.rowCard, !enabled && styles.rowDisabled]}>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text style={styles.rowHint}>{row.hint}</Text>
            </View>
            <Switch
              value={value}
              disabled={!enabled}
              onValueChange={(next) => setReminderSettings({ [row.key]: next })}
              trackColor={{ false: colors.divider, true: colors.aquaDeep }}
              thumbColor={value && enabled ? colors.teal : '#f4f3f4'}
            />
          </View>
        );
      })}

      <Text style={styles.footNote}>
        Reminders are calm cards shown inside the matching period card while the app is open. They
        never run in the background and never appear as phone notifications.
      </Text>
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
  policyCard: {
    backgroundColor: colors.reminderBg,
    borderWidth: 1,
    borderColor: colors.reminderBorder,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  policyText: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  rowDisabled: {
    opacity: 0.5,
  },
  rowText: {
    flex: 1,
    paddingRight: 10,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  rowHint: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 2,
  },
  footNote: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 8,
    lineHeight: 17,
  },
});
