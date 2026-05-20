import { create } from 'zustand';
import { Energy } from '../../entities/types';

interface EnergyState {
  energy: Energy;
  consumeEnergy: (amount: number) => boolean;
  addReserve: (amount: number) => void;
  refillFree: () => void;
  tickRegen: () => void;
}

const initialEnergy: Energy = {
  current: 85,
  max: 100,
  reserve: 50, // 50 reserve points
  lastRegenTime: Date.now(),
  regenRateSec: 20 // 1 energy per 20 seconds
};

export const useEnergyStore = create<EnergyState>((set, get) => ({
  energy: initialEnergy,

  consumeEnergy: (amount) => {
    const { energy } = get();
    if (energy.current >= amount) {
      set((state) => ({ energy: { ...state.energy, current: state.energy.current - amount } }));
      return true;
    } else if (energy.current + energy.reserve >= amount) {
      const neededFromReserve = amount - energy.current;
      set((state) => ({
        energy: {
          ...state.energy,
          current: 0,
          reserve: state.energy.reserve - neededFromReserve
        }
      }));
      return true;
    }
    return false;
  },

  addReserve: (amount) => {
    set((state) => ({ energy: { ...state.energy, reserve: state.energy.reserve + amount } }));
  },

  refillFree: () => {
    set((state) => ({ energy: { ...state.energy, current: state.energy.max } }));
  },

  tickRegen: () => {
    const now = Date.now();
    set((state) => {
      const { current, max, lastRegenTime, regenRateSec } = state.energy;
      if (current >= max) {
        return { energy: { ...state.energy, lastRegenTime: now } };
      }

      const elapsedSecs = Math.floor((now - lastRegenTime) / 1000);
      const pointsToAdd = Math.floor(elapsedSecs / regenRateSec);

      if (pointsToAdd > 0) {
        const newCurrent = Math.min(max, current + pointsToAdd);
        const newRegenTime = lastRegenTime + pointsToAdd * regenRateSec * 1000;
        return {
          energy: { ...state.energy, current: newCurrent, lastRegenTime: newRegenTime }
        };
      }
      return state;
    });
  }
}));
