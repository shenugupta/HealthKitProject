
import { useMemo } from 'react';

import { mockMetrics, metricOrder } from '../data/mockMetrics';

import type {
  HealthMetric,
  HealthMetricType,
} from '@/features/health-metrics/types/healthMetric';

import { metricDefinitions } from '@/features/health-metrics/data/metricDefinitions';

export function useDashboardMetrics() {
  return useMemo(() => {
    const latestMetrics: Partial<
      Record<HealthMetricType, HealthMetric>
    > = {};

    for (const metric of mockMetrics) {
      const existing = latestMetrics[metric.type];

      if (
        !existing ||
        new Date(metric.recordedAt).getTime() >
          new Date(existing.recordedAt).getTime()
      ) {
        latestMetrics[metric.type] = metric;
      }
    }

    const orderedMetrics = metricOrder.map((type) => ({
      type,
      definition: metricDefinitions[type],
      metric: latestMetrics[type] ?? null,
    }));

    const recentMeasurements = [...mockMetrics]
      .sort(
        (a, b) =>
          new Date(b.recordedAt).getTime() -
          new Date(a.recordedAt).getTime(),
      )
      .slice(0, 5);

    return {
      metrics: orderedMetrics,
      recentMeasurements,
      totalMeasurements: mockMetrics.length,
      hasMeasurements: mockMetrics.length > 0,
    };
  }, []);
}
