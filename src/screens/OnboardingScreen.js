// First-launch welcome screen introducing the four time-of-day cards.

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, getPeriodColors } from '../theme';
import { PERIODS, MANUAL_TRACKING_DISCLAIMER } from '../constants';
import { useApp } from '../context/AppContext';

export default function OnboardingScreen({ navigation }) {
  const { setOnboardingCompleted } = useApp();

  const finish = () => {
    setOnboardingCompleted(true);
    navigation?.reset?.({ index: 0, routes: [{ name: 'Home' }] });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.miniCardsRow}>
          {PERIODS.map((period) => {
            const pc = getPeriodColors(period.key);
            return (
              <View
                key={period.key}
                style={[styles.miniCard, { backgroundColor: pc.bg, borderColor: pc.border }]}
              >
                <View style={[styles.miniDot, { backgroundColor: pc.accent }]} />
                <Text style={[styles.miniLabel, { color: pc.text }]}>{period.label}</Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.title}>AquaCards</Text>
        <Text style={styles.subtitle}>Track your water by parts of the day.</Text>

        <View style={styles.pointCard}>
          <Text style={styles.pointTitle}>Four daily cards</Text>
          <Text style={styles.pointText}>
            Add drinks to Morning, Afternoon, Evening, or Night. Each card keeps its own total,
            entries and progress, and together they build your daily goal.
          </Text>
        </View>

        <View style={styles.pointCard}>
          <Text style={styles.pointTitle}>Manual tracking</Text>
          <Text style={styles.pointText}>
            Water entries are added manually. Manual tracking only. No sensors, no account, no
            internet.
          </Text>
        </View>

        <View style={styles.pointCard}>
          <Text style={styles.pointTitle}>Private and offline</Text>
          <Text style={styles.pointText}>
            Everything is stored only on this device. AquaCards works fully in airplane mode.
          </Text>
        </View>

        <View style={styles.pointCard}>
          <Text style={styles.pointTitle}>Gentle in-app reminders</Text>
          <Text style={styles.pointText}>
            Reminders appear only inside the app, as calm cards in the matching time period. No
            phone notifications.
          </Text>
        </View>

        <Text style={styles.disclaimer}>{MANUAL_TRACKING_DISCLAIMER}</Text>

        <TouchableOpacity style={styles.primaryButton} onPress={finish}>
          <Text style={styles.primaryButtonText}>Start My Day</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={finish}>
          <Text style={styles.secondaryButtonText}>Skip</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
  },
  miniCardsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    marginBottom: 20,
  },
  miniCard: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 6,
  },
  miniDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  miniLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.subtext,
    marginTop: 4,
    marginBottom: 18,
  },
  pointCard: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.divider,
    padding: 14,
    marginBottom: 10,
  },
  pointTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  pointText: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.subtext,
  },
  disclaimer: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.subtext,
    marginTop: 8,
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.subtext,
    fontSize: 14,
    fontWeight: '600',
  },
});
