
import type {
    HealthMetric,
    HealthMetricType,
  } from '@/features/health-metrics/types/healthMetric.types';
  
  export const mockMetrics: HealthMetric[] = [
    {
      id: 'bp-001',
      type: 'blood_pressure',
      value: 120,
      unit: 'mmHg',
      systolic: 120,
      diastolic: 80,
      recordedAt: '2026-12-10T08:30:00',
      status: 'normal',
    },
    {
      id: 'hr-001',
      type: 'heart_rate',
      value: 72,
      unit: 'bpm',
      recordedAt: '2026-12-10T08:35:00',
      status: 'normal',
    },
    {
      id: 'glucose-001',
      type: 'glucose',
      value: 98,
      unit: 'mg/dL',
      recordedAt: '2026-12-10T08:40:00',
      status: 'normal',
      context: 'Fasting',
    },
    {
      id: 'spo2-001',
      type: 'spo2',
      value: 98,
      unit: '%',
      recordedAt: '2026-12-10T08:45:00',
      status: 'normal',
    },
    {
      id: 'hr-002',
      type: 'heart_rate',
      value: 76,
      unit: 'bpm',
      recordedAt: '2026-12-09T18:30:00',
      status: 'normal',
    },
    {
      id: 'bp-002',
      type: 'blood_pressure',
      value: 122,
      unit: 'mmHg',
      systolic: 122,
      diastolic: 82,
      recordedAt: '2026-12-09T09:00:00',
      status: 'normal',
    },
  ];
  
  export const metricOrder: HealthMetricType[] = [
    'blood_pressure',
    'heart_rate',
    'glucose',
    'spo2',
  ];
  