// Edit the three glass presets (name + amount). Changes apply to future entries only.

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { DEFAULT_GLASS_PRESETS, MAX_PRESET_ML } from '../constants';
import { useApp } from '../context/AppContext';
import { parseAmountInput } from '../utils';

export default function GlassPresetsScreen({ navigation }) {
  const { appData, updateGlassPreset } = useApp();
  const presets = appData?.settings?.glassPresets ?? DEFAULT_GLASS_PRESETS;

  const [form, setForm] = useState(() => {
    const initial = {};
    DEFAULT_GLASS_PRESETS.forEach((defaultPreset) => {
      const preset = presets.find((p) => p?.id === defaultPreset.id) ?? defaultPreset;
      initial[defaultPreset.id] = {
        name: String(preset?.name ?? defaultPreset.name),
        amount: String(preset?.amountMl ?? defaultPreset.amountMl),
      };
    });
    return initial;
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const setField = (presetId, field, value) => {
    setForm((prev) => ({
      ...prev,
      [presetId]: { ...(prev?.[presetId] ?? {}), [field]: value },
    }));
    setErrors((prev) => ({ ...prev, [presetId]: '' }));
    setSaved(false);
  };

  const saveAll = () => {
    const nextErrors = {};
    let allValid = true;
    DEFAULT_GLASS_PRESETS.forEach((defaultPreset) => {
      const values = form?.[defaultPreset.id] ?? {};
      const name = String(values?.name ?? '').trim();
      const amount = parseAmountInput(values?.amount);
      if (name.length === 0) {
        nextErrors[defaultPreset.id] = 'Name must not be empty.';
        allValid = false;
        return;
      }
      if (!Number.isFinite(amount) || !(amount > 0)) {
        nextErrors[defaultPreset.id] = 'Amount must be greater than 0.';
        allValid = false;
        return;
      }
      if (amount > MAX_PRESET_ML) {
        nextErrors[defaultPreset.id] = `Amount must not exceed ${MAX_PRESET_ML} ml.`;
        allValid = false;
      }
    });
    setErrors(nextErrors);
    if (!allValid) return;
    DEFAULT_GLASS_PRESETS.forEach((defaultPreset) => {
      const values = form?.[defaultPreset.id] ?? {};
      updateGlassPreset(defaultPreset.id, {
        name: String(values?.name ?? '').trim(),
        amountMl: parseAmountInput(values?.amount),
      });
    });
    setSaved(true);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.note}>Preset changes apply to future entries only.</Text>

      {DEFAULT_GLASS_PRESETS.map((defaultPreset) => {
        const values = form?.[defaultPreset.id] ?? { name: '', amount: '' };
        const error = errors?.[defaultPreset.id] ?? '';
        return (
          <View key={defaultPreset.id} style={styles.presetCard}>
            <Text style={styles.presetTitle}>{defaultPreset.name}</Text>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={values.name}
              onChangeText={(text) => setField(defaultPreset.id, 'name', text)}
              placeholder={defaultPreset.name}
              placeholderTextColor={colors.subtext}
              maxLength={30}
            />
            <Text style={styles.fieldLabel}>Amount (ml)</Text>
            <TextInput
              style={styles.input}
              value={values.amount}
              onChangeText={(text) => setField(defaultPreset.id, 'amount', text)}
              placeholder={String(defaultPreset.amountMl)}
              placeholderTextColor={colors.subtext}
              keyboardType="numeric"
              maxLength={5}
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>
        );
      })}

      {saved ? <Text style={styles.savedText}>Presets saved.</Text> : null}

      <TouchableOpacity style={styles.primaryButton} onPress={saveAll}>
        <Text style={styles.primaryButtonText}>Save Presets</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation?.goBack?.()}>
        <Text style={styles.secondaryButtonText}>Back</Text>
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
  note: {
    fontSize: 13,
    color: colors.subtext,
    marginBottom: 14,
  },
  presetCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  presetTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.subtext,
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 15,
    color: colors.text,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 8,
  },
  savedText: {
    color: colors.success,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  primaryButton: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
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
