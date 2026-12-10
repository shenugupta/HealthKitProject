
import type {
    HealthMetric,
    HealthMetricsResponse,
    MetricPeriod,
    MetricType,
  } from '../types/healthMetric.types';
  
  const dailyLabels = [
    '6 AM',
    '8 AM',
    '10 AM',
    '12 PM',
    '2 PM',
    '4 PM',
    '6 PM',
  ];
  
  const weeklyLabels = [
    'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun',
  ];
  
  const monthlyLabels = [
    'W1', 'W2', 'W3', 'W4',
  ];
  
  const mockMetrics: HealthMetric[] = [
    {
      id: 'heart-rate',
      title: 'Heart Rate',
      value: '72',
      unit: 'BPM',
      status: 'Latest reading',
      description: 'Heart beats per minute',
      recordedAt: new Date().toISOString(),
      history: [68, 72, 75, 70, 74, 71, 72],
      historyLabels: dailyLabels,
    },
    {
      id: 'blood-oxygen',
      title: 'Blood Oxygen',
      value: '98',
      unit: '% SpO₂',
      status: 'Latest reading',
      description: 'Peripheral oxygen saturation',
      recordedAt: new Date().toISOString(),
      history: [97, 98, 99, 98, 97, 98, 98],
      historyLabels: dailyLabels,
    },
    {
      id: 'blood-pressure',
      title: 'Blood Pressure',
      value: '120/80',
      unit: 'mmHg',
      status: 'Latest reading',
      description: 'Systolic / diastolic pressure',
      recordedAt: new Date().toISOString(),
      history: [118, 122, 120, 119, 121, 120, 120],
      historyLabels: dailyLabels,
    },
    {
      id: 'temperature',
      title: 'Temperature',
      value: '36.8',
      unit: '°C',
      status: 'Latest reading',
      description: 'Body temperature',
      recordedAt: new Date().toISOString(),
      history: [36.6, 36.7, 36.8, 36.9, 36.7, 36.8, 36.8],
      historyLabels: dailyLabels,
    },
    {
      id: 'steps',
      title: 'Steps',
      value: '6250',
      unit: 'steps',
      status: 'Today total',
      description: 'Daily step count',
      recordedAt: new Date().toISOString(),
      history: [1200, 2300, 3100, 4200, 5100, 5700, 6250],
      historyLabels: dailyLabels,
    },
    {
      id: 'sleep',
      title: 'Sleep',
      value: '7.5',
      unit: 'hours',
      status: 'Last night',
      description: 'Total sleep duration',
      recordedAt: new Date().toISOString(),
      history: [6.5, 7, 7.5, 6.8, 8, 7.2, 7.5],
      historyLabels: dailyLabels,
    },
  ];
  
  const weeklyHistory: Record<MetricType, number[]> = {
    'heart-rate': [70, 72, 74, 71, 73, 69, 72],
    'blood-oxygen': [97, 98, 98, 97, 99, 98, 98],
    'blood-pressure': [119, 121, 120, 118, 122, 120, 120],
    temperature: [36.7, 36.8, 36.9, 36.7, 36.8, 36.6, 36.8],
    steps: [5400, 6200, 7100, 4800, 8200, 7500, 6250],
    sleep: [7, 7.5, 6.8, 8, 7.2, 6.5, 7.5],
  };
  
  const monthlyHistory: Record<MetricType, number[]> = {
    'heart-rate': [71, 72, 73, 72],
    'blood-oxygen': [98, 97, 98, 98],
    'blood-pressure': [120, 121, 119, 120],
    temperature: [36.7, 36.8, 36.7, 36.8],
    steps: [5900, 6500, 7100, 6250],
    sleep: [7.1, 7.3, 7.5, 7.5],
  };
  
  const getLabels = (period: MetricPeriod): string[] => {
    switch (period) {
      case 'week':
        return weeklyLabels;
      case 'month':
        return monthlyLabels;
      default:
        return dailyLabels;
    }
  };
  
  export const healthMetricsService = {
    async getMetrics(): Promise<HealthMetricsResponse> {
      await new Promise((resolve) => setTimeout(resolve, 500));
  
      return {
        metrics: mockMetrics,
        updatedAt: new Date().toISOString(),
      };
    },
  
    async getMetric(
      type: MetricType,
      period: MetricPeriod,
    ): Promise<HealthMetric | null> {
      await new Promise((resolve) => setTimeout(resolve, 300));
  
      const metric = mockMetrics.find((item) => item.id === type);
  
      if (!metric) {
        return null;
      }
  
      const history =
        period === 'week'
          ? weeklyHistory[type]
          : period === 'month'
            ? monthlyHistory[type]
            : metric.history;
  
      return {
        ...metric,
        history,
        historyLabels: getLabels(period),
      };
    },
  };
  