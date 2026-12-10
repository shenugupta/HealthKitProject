
import { useCallback, useEffect, useState } from 'react';

import { healthMetricsService } from '../services/healthMetricsService';

import type {
  HealthMetric,
  MetricPeriod,
  MetricType,
} from '../types/healthMetric.types';

export function useHealthMetrics() {
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMetrics = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await healthMetricsService.getMetrics();
      setMetrics(response.metrics);
    } catch {
      setError('Unable to load health metrics.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMetrics();
  }, [loadMetrics]);

  return { metrics, isLoading, error, refresh: loadMetrics };
}

export function useHealthMetricDetail(
  type: MetricType,
  period: MetricPeriod,
) {
  const [metric, setMetric] = useState<HealthMetric | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadMetric() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await healthMetricsService.getMetric(type, period);

        if (isActive) {
          setMetric(result);

          if (!result) {
            setError('Metric not found.');
          }
        }
      } catch {
        if (isActive) {
          setError('Unable to load metric details.');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadMetric();

    return () => {
      isActive = false;
    };
  }, [type, period]);

  return { metric, isLoading, error };
}
