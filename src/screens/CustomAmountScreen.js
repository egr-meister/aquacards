// Add a custom water amount to a chosen period.

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { MAX_ENTRY_ML } from '../constants';
import { useApp } from '../context/AppContext';
import {
  todayStr,
  nowTimeStr,
  getCurrentPeriod,
  isValidPeriod,
  isValidDateStr,
  parseAmountInput,
  formatDateLabel,
} from '../utils';
import PeriodChips from '../components/PeriodChips';

export default function CustomAmountScreen({ navigation, route }) {
  const { addEntry } = useApp();
  const params = route?.params ?? {};
  const initialPeriod = isValidPeriod(params?.period) ? params.period : getCurrentPeriod();
  const date = isValidDateStr(params?.date) ? params.date : todayStr();

  const [amountText, setAmountText] = useState('');
  const [label, setLabel] = useState('');
  const [period, setPeriod] = useState(initialPeriod);
  const [error, setError] = useState('');

  const submit = () => {
    const amount = parseAmountInput(amountText);
    if (!Number.isFinite(amount) || !(amount > 0)) {
      setError('Amount must be greater than 0.');
      return;
    }
    if (amount > MAX_ENTRY_ML) {
      setError(`Amount must not exceed ${MAX_ENTRY_ML} ml per entry.`);
      return;
    }
    if (!isValidPeriod(period)) {
      setError('Please choose a valid period.');
      return;
    }
    const ok = addEntry({
      date,
      time: nowTimeStr(),
      period,
      amountMl: amount,
      label,
      source: 'custom',
    });
    if (!ok) {
      setError('Could not add this amount. Please check the value.');
      return;
    }
    navigation?.goBack?.();
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.dateText}>Adding to {formatDateLabel(date)}</Text>

      <Text style={styles.fieldLabel}>Custom amount (ml)</Text>
      <TextInput
        style={styles.input}
        value={amountText}
        onChangeText={(text) => {
          setAmountText(text);
          setError('');
        }}
        placeholder="e.g. 180"
        placeholderTextColor={colors.subtext}
        keyboardType="numeric"
        maxLength={6}
      />

      <Text style={styles.fieldLabel}>Choose period</Text>
      <PeriodChips selected={period} onSelect={setPeriod} />

      <Text style={styles.fieldLabel}>Label (optional)</Text>
      <TextInput
        style={styles.input}
        value={label}
        onChangeText={setLabel}
        placeholder="e.g. Herbal tea"
        placeholderTextColor={colors.subtext}
        maxLength={40}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity style={styles.primaryButton} onPress={submit}>
        <Text style={styles.primaryButtonText}>Add Water</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation?.goBack?.()}>
        <Text style={styles.secondaryButtonText}>Cancel</Text>
      </TouchableOpacity>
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
  dateText: {
    fontSize: 13,
    color: colors.subtext,
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    marginTop: 12,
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
    marginTop: 12,
  },
  primaryButton: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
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
