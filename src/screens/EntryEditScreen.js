// Add or edit a single water entry: date, time, period, amount, label.

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { colors } from '../theme';
import { MAX_ENTRY_ML } from '../constants';
import { useApp } from '../context/AppContext';
import {
  todayStr,
  nowTimeStr,
  isValidDateStr,
  isValidTimeStr,
  isValidPeriod,
  parseAmountInput,
  getPeriodForTime,
  getCurrentPeriod,
} from '../utils';
import PeriodChips from '../components/PeriodChips';

export default function EntryEditScreen({ navigation, route }) {
  const { appData, addEntry, updateEntry, deleteEntry } = useApp();
  const params = route?.params ?? {};
  const entryId = typeof params?.entryId === 'string' ? params.entryId : null;
  const entries = appData?.entries ?? [];
  const existing = entryId ? entries.find((item) => item?.id === entryId) ?? null : null;
  const isEditMode = entryId !== null;

  const [dateText, setDateText] = useState(
    existing?.date ?? (isValidDateStr(params?.date) ? params.date : todayStr())
  );
  const [timeText, setTimeText] = useState(existing?.time ?? nowTimeStr());
  const [period, setPeriod] = useState(
    existing?.period ?? (isValidPeriod(params?.period) ? params.period : getCurrentPeriod())
  );
  const [amountText, setAmountText] = useState(
    existing ? String(existing.amountMl) : ''
  );
  const [label, setLabel] = useState(existing?.label ?? '');
  const [error, setError] = useState('');

  if (isEditMode && !existing) {
    // Entry no longer exists: show a safe fallback instead of crashing.
    return (
      <View style={styles.missingWrap}>
        <Text style={styles.missingTitle}>Entry not found</Text>
        <Text style={styles.missingText}>
          This water entry no longer exists. It may have been deleted.
        </Text>
        <TouchableOpacity style={styles.primaryButton} onPress={() => navigation?.goBack?.()}>
          <Text style={styles.primaryButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const matchPeriodToTime = () => {
    if (isValidTimeStr(timeText)) {
      setPeriod(getPeriodForTime(timeText));
      setError('');
    } else {
      setError('Enter a valid time (HH:mm) first.');
    }
  };

  const save = () => {
    if (!isValidDateStr(dateText)) {
      setError('Date must be in YYYY-MM-DD format.');
      return;
    }
    if (!isValidTimeStr(timeText)) {
      setError('Time must be in HH:mm format (00:00–23:59).');
      return;
    }
    if (!isValidPeriod(period)) {
      setError('Please choose a valid period.');
      return;
    }
    const amount = parseAmountInput(amountText);
    if (!Number.isFinite(amount) || !(amount > 0)) {
      setError('Amount must be greater than 0.');
      return;
    }
    if (amount > MAX_ENTRY_ML) {
      setError(`Amount must not exceed ${MAX_ENTRY_ML} ml per entry.`);
      return;
    }
    if (isEditMode) {
      updateEntry(entryId, {
        date: dateText,
        time: timeText,
        period,
        amountMl: amount,
        label,
      });
    } else {
      addEntry({
        date: dateText,
        time: timeText,
        period,
        amountMl: amount,
        label,
        source: 'custom',
      });
    }
    navigation?.goBack?.();
  };

  const confirmDelete = () => {
    Alert.alert('Delete entry?', 'This will remove this water entry.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteEntry(entryId);
          navigation?.goBack?.();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.fieldLabel}>Date (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        value={dateText}
        onChangeText={(text) => {
          setDateText(text);
          setError('');
        }}
        placeholder="2026-07-06"
        placeholderTextColor={colors.subtext}
        maxLength={10}
        autoCapitalize="none"
      />

      <Text style={styles.fieldLabel}>Time (HH:mm)</Text>
      <TextInput
        style={styles.input}
        value={timeText}
        onChangeText={(text) => {
          setTimeText(text);
          setError('');
        }}
        placeholder="08:30"
        placeholderTextColor={colors.subtext}
        maxLength={5}
        autoCapitalize="none"
      />

      <View style={styles.periodHeaderRow}>
        <Text style={styles.fieldLabel}>Period</Text>
        <TouchableOpacity onPress={matchPeriodToTime}>
          <Text style={styles.matchLink}>Match period to time</Text>
        </TouchableOpacity>
      </View>
      <PeriodChips selected={period} onSelect={setPeriod} />

      <Text style={styles.fieldLabel}>Amount (ml)</Text>
      <TextInput
        style={styles.input}
        value={amountText}
        onChangeText={(text) => {
          setAmountText(text);
          setError('');
        }}
        placeholder="e.g. 250"
        placeholderTextColor={colors.subtext}
        keyboardType="numeric"
        maxLength={6}
      />

      <Text style={styles.fieldLabel}>Label (optional)</Text>
      <TextInput
        style={styles.input}
        value={label}
        onChangeText={setLabel}
        placeholder="e.g. Lemon water"
        placeholderTextColor={colors.subtext}
        maxLength={40}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity style={styles.primaryButton} onPress={save}>
        <Text style={styles.primaryButtonText}>Save Entry</Text>
      </TouchableOpacity>

      {isEditMode && (
        <TouchableOpacity style={styles.deleteButton} onPress={confirmDelete}>
          <Text style={styles.deleteButtonText}>Delete Entry</Text>
        </TouchableOpacity>
      )}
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
    marginTop: 12,
  },
  periodHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  matchLink: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.teal,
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
  deleteButton: {
    borderWidth: 1.5,
    borderColor: colors.danger,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteButtonText: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: '700',
  },
  missingWrap: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
    justifyContent: 'center',
  },
  missingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  missingText: {
    fontSize: 14,
    color: colors.subtext,
    textAlign: 'center',
    marginBottom: 20,
  },
});
