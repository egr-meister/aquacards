// Settings hub: shortcuts, toggles, data actions, disclaimers, privacy note.

import React from 'react';
import { View, Text, Switch, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors } from '../theme';
import {
  MANUAL_TRACKING_DISCLAIMER,
  PRIVACY_NOTE,
  DEFAULT_GOAL_ML,
} from '../constants';
import { useApp } from '../context/AppContext';
import { todayStr, formatMl } from '../utils';

export default function SettingsScreen({ navigation }) {
  const {
    appData,
    setCompactMode,
    setOnboardingCompleted,
    resetDay,
    deleteAllEntries,
    resetAllData,
  } = useApp();
  const settings = appData?.settings ?? {};
  const compact = settings?.compactMode === true;
  const goalMl = Math.max(1, Number(settings?.dailyGoalMl ?? DEFAULT_GOAL_ML));

  const confirmResetToday = () => {
    Alert.alert('Reset this day?', 'This will remove all water entries for the selected day.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => resetDay(todayStr()) },
    ]);
  };

  const confirmDeleteAll = () => {
    Alert.alert(
      'Delete all water records?',
      'This will remove every water entry from all days. Goal, presets and settings are kept.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete All', style: 'destructive', onPress: () => deleteAllEntries() },
      ]
    );
  };

  const confirmResetAll = () => {
    Alert.alert(
      'Reset all local data?',
      'This will remove all entries, goal, presets, reminders and settings, and restore defaults.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset Everything',
          style: 'destructive',
          onPress: () => {
            resetAllData();
            navigation?.reset?.({ index: 0, routes: [{ name: 'Onboarding' }] });
          },
        },
      ]
    );
  };

  const showOnboardingAgain = () => {
    setOnboardingCompleted(false);
    navigation?.reset?.({ index: 0, routes: [{ name: 'Onboarding' }] });
  };

  const NavRow = ({ title, subtitle, onPress }) => (
    <TouchableOpacity style={styles.navRow} onPress={onPress}>
      <View style={styles.navRowText}>
        <Text style={styles.navRowTitle}>{title}</Text>
        {subtitle ? <Text style={styles.navRowSubtitle}>{subtitle}</Text> : null}
      </View>
      <Text style={styles.navRowArrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Tracking</Text>
      <View style={styles.card}>
        <NavRow
          title="Daily goal"
          subtitle={`Current goal: ${formatMl(goalMl)}`}
          onPress={() => navigation?.navigate?.('GoalSettings')}
        />
        <View style={styles.dividerLine} />
        <NavRow
          title="Glass presets"
          subtitle="Customize quick add glass sizes"
          onPress={() => navigation?.navigate?.('GlassPresets')}
        />
        <View style={styles.dividerLine} />
        <NavRow
          title="In-app reminders"
          subtitle="Gentle reminder cards by period"
          onPress={() => navigation?.navigate?.('ReminderSettings')}
        />
      </View>

      <Text style={styles.sectionTitle}>Appearance</Text>
      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View style={styles.navRowText}>
            <Text style={styles.navRowTitle}>Compact mode</Text>
            <Text style={styles.navRowSubtitle}>Smaller period cards on the home screen</Text>
          </View>
          <Switch
            value={compact}
            onValueChange={(value) => setCompactMode(value)}
            trackColor={{ false: colors.divider, true: colors.aquaDeep }}
            thumbColor={compact ? colors.teal : '#f4f3f4'}
          />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Data</Text>
      <View style={styles.card}>
        <NavRow
          title="Show onboarding again"
          subtitle="Replay the welcome introduction"
          onPress={showOnboardingAgain}
        />
        <View style={styles.dividerLine} />
        <NavRow
          title="Reset today"
          subtitle="Remove all of today's water entries"
          onPress={confirmResetToday}
        />
        <View style={styles.dividerLine} />
        <NavRow
          title="Delete all water records"
          subtitle="Remove entries from every day"
          onPress={confirmDeleteAll}
        />
        <View style={styles.dividerLine} />
        <NavRow
          title="Reset all local data"
          subtitle="Restore the app to its default state"
          onPress={confirmResetAll}
        />
      </View>

      <Text style={styles.sectionTitle}>About</Text>
      <View style={styles.card}>
        <Text style={styles.aboutTitle}>AquaCards 1.0.0</Text>
        <Text style={styles.aboutText}>
          A calm, offline, manual water tracker built around four daily time-period cards:
          Morning, Afternoon, Evening and Night.
        </Text>
        <View style={styles.dividerLine} />
        <Text style={styles.aboutTitle}>Manual tracking</Text>
        <Text style={styles.aboutText}>{MANUAL_TRACKING_DISCLAIMER}</Text>
        <View style={styles.dividerLine} />
        <Text style={styles.aboutTitle}>Privacy</Text>
        <Text style={styles.aboutText}>{PRIVACY_NOTE}</Text>
      </View>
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
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.subtext,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 10,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 12,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  navRowText: {
    flex: 1,
    paddingRight: 10,
  },
  navRowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  navRowSubtitle: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 2,
  },
  navRowArrow: {
    fontSize: 16,
    color: colors.teal,
  },
  dividerLine: {
    height: 1,
    backgroundColor: colors.divider,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: 10,
  },
  aboutText: {
    fontSize: 12,
    color: colors.subtext,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 10,
  },
});
