// Daily goal settings. The goal is a personal tracking target, not medical advice.

import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { DEFAULT_GOAL_ML, MAX_GOAL_ML } from '../constants';
import { useApp } from '../context/AppContext';
import { parseAmountInput } from '../utils';

export default function GoalSettingsScreen({ navigation }) {
  const { appData, setDailyGoal } = useApp();
  const currentGoal = Math.max(1, Number(appData?.settings?.dailyGoalMl ?? DEFAULT_GOAL_ML));

  const [goalText, setGoalText] = useState(String(currentGoal));
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const save = () => {
    const goal = parseAmountInput(goalText);
    if (!Number.isFinite(goal) || !(goal > 0)) {
      setError('Goal must be greater than 0.');
      setSaved(false);
      return;
    }
    if (goal > MAX_GOAL_ML) {
      setError(`Goal should not exceed ${MAX_GOAL_ML} ml.`);
      setSaved(false);
      return;
    }
    const ok = setDailyGoal(goal);
    if (!ok) {
      setError('Could not save this goal. Please check the value.');
      setSaved(false);
      return;
    }
    setError('');
    setSaved(true);
  };

  const resetToDefault = () => {
    setGoalText(String(DEFAULT_GOAL_ML));
    setDailyGoal(DEFAULT_GOAL_ML);
    setError('');
    setSaved(true);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.fieldLabel}>Daily water goal (ml)</Text>
      <TextInput
        style={styles.input}
        value={goalText}
        onChangeText={(text) => {
          setGoalText(text);
          setError('');
          setSaved(false);
        }}
        placeholder={String(DEFAULT_GOAL_ML)}
        placeholderTextColor={colors.subtext}
        keyboardType="numeric"
        maxLength={6}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {saved ? <Text style={styles.savedText}>Goal saved.</Text> : null}

      <TouchableOpacity style={styles.primaryButton} onPress={save}>
        <Text style={styles.primaryButtonText}>Save Goal</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.outlineButton} onPress={resetToDefault}>
        <Text style={styles.outlineButtonText}>Reset to Default ({DEFAULT_GOAL_ML} ml)</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation?.goBack?.()}>
        <Text style={styles.secondaryButtonText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        The daily goal is only a personal tracking target that all four period cards contribute to
        together. It is not medical advice.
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
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    marginTop: 10,
  },
  savedText: {
    color: colors.success,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
  },
  primaryButton: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  outlineButton: {
    borderWidth: 1.5,
    borderColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  outlineButtonText: {
    color: colors.teal,
    fontSize: 14,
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
  note: {
    fontSize: 12,
    color: colors.subtext,
    lineHeight: 17,
    marginTop: 8,
  },
});
