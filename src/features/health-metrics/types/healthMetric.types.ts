
export type MetricType =
  | 'heart-rate'
  | 'blood-oxygen'
  | 'blood-pressure'
  | 'temperature'
  | 'steps'
  | 'sleep';

export type MetricPeriod = 'day' | 'week' | 'month';

export interface HealthMetric {
  id: MetricType;
  title: string;
  value: string;
  unit: string;
  status: string;
  description: string;
  recordedAt: string;
  history: number[];
  historyLabels: string[];
}

export interface HealthMetricsResponse {
  metrics: HealthMetric[];
  updatedAt: string;
}
