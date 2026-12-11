
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

import type { MetricType } from '@/features/health-metrics/types/healthMetric';
import { useMeasurementsStore } from '@/features/health-metrics/store/useMeasurementsStore';
import { Colors } from '@/theme/Colors';

const metricOptions: {
  type: MetricType;
  label: string;
  unit: string;
}[] = [
  { type: 'heart-rate', label: 'Heart Rate', unit: 'bpm' },
  { type: 'blood-oxygen', label: 'Blood Oxygen', unit: '%' },
  { type: 'blood-pressure', label: 'Blood Pressure', unit: 'mmHg' },
  { type: 'temperature', label: 'Temperature', unit: '°C' },
  { type: 'steps', label: 'Steps', unit: 'steps' },
  { type: 'sleep', label: 'Sleep', unit: 'hours' },
];

export default function AddMeasurementScreen() {
  const router = useRouter();
  const addMeasurement = useMeasurementsStore(
    (state) => state.addMeasurement,
  );

  const [selectedType, setSelectedType] =
    useState<MetricType>('heart-rate');

  const [value, setValue] = useState('');
  const [secondaryValue, setSecondaryValue] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const selectedMetric = metricOptions.find(
    (item) => item.type === selectedType,
  )!;

  const isBloodPressure = selectedType === 'blood-pressure';

  const handleTypeChange = (type: MetricType) => {
    setSelectedType(type);
    setValue('');
    setSecondaryValue('');
    setError('');
  };

  const validate = () => {
    const primary = Number(value);

    if (!value.trim() || !Number.isFinite(primary)) {
      return 'Please enter a valid measurement.';
    }

    if (primary <= 0) {
      return 'Measurement must be greater than zero.';
    }

    if (isBloodPressure) {
      const diastolic = Number(secondaryValue);

      if (!secondaryValue.trim() || !Number.isFinite(diastolic)) {
        return 'Please enter diastolic pressure.';
      }

      if (diastolic <= 0 || primary <= diastolic) {
        return 'Systolic pressure must be greater than diastolic pressure.';
      }
    }

    if (selectedType === 'blood-oxygen' && primary > 100) {
      return 'Blood oxygen cannot exceed 100%.';
    }

    if (selectedType === 'heart-rate' && primary > 300) {
      return 'Please enter a valid heart rate.';
    }

    if (selectedType === 'temperature' && (primary < 25 || primary > 45)) {
      return 'Please enter a temperature between 25°C and 45°C.';
    }

    if (selectedType === 'steps' && !Number.isInteger(primary)) {
      return 'Steps must be a whole number.';
    }

    if (selectedType === 'sleep' && primary > 24) {
      return 'Sleep duration cannot exceed 24 hours.';
    }

    return '';
  };

  const handleSave = () => {
    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    addMeasurement({
        id: `${Date.now()}`,
        type: selectedType,
        value: Number(value),
        ...(isBloodPressure
          ? { secondaryValue: Number(secondaryValue) }
          : {}),
        unit: selectedMetric.unit,
        recordedAt: new Date().toISOString(),
      });

    Alert.alert(
      'Measurement saved',
      'Your health measurement has been added.',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ],
    );
  };

  const inputPlaceholder =
    selectedType === 'blood-pressure'
      ? 'Systolic pressure'
      : `Enter ${selectedMetric.label.toLowerCase()}`;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>

        <Text style={styles.heading}>Add Measurement</Text>
        <Text style={styles.subtitle}>
          Record your latest health reading.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Measurement Type</Text>

      <View style={styles.options}>
        {metricOptions.map((metric) => {
          const active = selectedType === metric.type;

          return (
            <Pressable
              key={metric.type}
              onPress={() => handleTypeChange(metric.type)}
              style={[
                styles.option,
                active && styles.selectedOption,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  active && styles.selectedOptionText,
                ]}
              >
                {metric.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Measurement Value</Text>

        <Text style={styles.label}>
          {isBloodPressure ? 'Systolic (mmHg)' : selectedMetric.label}
        </Text>

        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(text) => {
            setValue(text);
            setError('');
          }}
          placeholder={inputPlaceholder}
          keyboardType={
            selectedType === 'steps' ? 'number-pad' : 'decimal-pad'
          }
          placeholderTextColor={Colors.textSecondary}
        />

        {isBloodPressure && (
          <>
            <Text style={styles.label}>Diastolic (mmHg)</Text>
            <TextInput
              style={styles.input}
              value={secondaryValue}
              onChangeText={(text) => {
                setSecondaryValue(text);
                setError('');
              }}
              placeholder="Enter diastolic pressure"
              keyboardType="number-pad"
              placeholderTextColor={Colors.textSecondary}
            />
          </>
        )}

        <Text style={styles.label}>Notes (optional)</Text>
        <TextInput
          style={[styles.input, styles.notesInput]}
          value={notes}
          onChangeText={setNotes}
          placeholder="Add any notes..."
          multiline
          placeholderTextColor={Colors.textSecondary}
        />

        <Text style={styles.recordedAt}>
          Recorded at: {new Date().toLocaleString()}
        </Text>

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Measurement</Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 28,
  },
  backText: {
    color: Colors.primary,
    fontSize: 16,
    marginBottom: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    color: Colors.textSecondary,
    marginTop: 6,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 14,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedOption: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  optionText: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#FFFFFF',
  },
  form: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: Colors.text,
    backgroundColor: Colors.background,
  },
  notesInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  recordedAt: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 16,
  },
  error: {
    color: Colors.primary,
    marginTop: 12,
    fontSize: 13,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 22,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonText: {
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
