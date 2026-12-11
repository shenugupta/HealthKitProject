
import type { MetricType } from './healthMetric.types'

export interface MeasurementRecord {
  id: string;
  type: MetricType;
  value: number;
  secondaryValue?: number;
  unit: string;
  recordedAt: string;
}
