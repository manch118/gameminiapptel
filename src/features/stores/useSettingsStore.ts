import { create } from 'zustand';
import { soundManager } from '../../shared/audio';
import i18n from '../../shared/i18n';

interface SettingsState {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  language: 'en' | 'ru' | 'uk';
  toggleSound: () => void;
  toggleHaptics: () => void;
  setLanguage: (lang: 'en' | 'ru' | 'uk') => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  soundEnabled: true,
  hapticsEnabled: true,
  language: 'en',

  toggleSound: () => {
    set((state) => {
      const next = !state.soundEnabled;
      soundManager.enabled = next;
      return { soundEnabled: next };
    });
  },

  toggleHaptics: () => {
    set((state) => ({ hapticsEnabled: !state.hapticsEnabled }));
  },

  setLanguage: (lang) => {
    i18n.changeLanguage(lang);
    set({ language: lang });
  }
}));
