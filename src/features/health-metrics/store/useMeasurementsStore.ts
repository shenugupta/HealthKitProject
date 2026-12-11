
import { create } from 'zustand';
import type { MeasurementRecord } from '../types/measurement';

interface MeasurementsState {
  measurements: MeasurementRecord[];
  addMeasurement: (measurement: MeasurementRecord) => void;
  removeMeasurement: (id: string) => void;
}

export const useMeasurementsStore = create<MeasurementsState>((set) => ({
  measurements: [],

  addMeasurement: (measurement) =>
    set((state) => ({
      measurements: [measurement, ...state.measurements],
    })),

  removeMeasurement: (id) =>
    set((state) => ({
      measurements: state.measurements.filter(
        (item) => item.id !== id,
      ),
    })),
}));
