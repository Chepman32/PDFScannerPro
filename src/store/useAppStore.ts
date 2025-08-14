import { create } from 'zustand';

export type ViewMode = 'grid' | 'list';

type AppState = {
  isOnboarded: boolean;
  isPremium: boolean;
  viewMode: ViewMode;
  setOnboarded: (value: boolean) => void;
  setPremium: (value: boolean) => void;
  setViewMode: (value: ViewMode) => void;
};

export const useAppStore = create<AppState>((set) => ({
  isOnboarded: false,
  isPremium: false,
  viewMode: 'grid',
  setOnboarded: (value) => set({ isOnboarded: value }),
  setPremium: (value) => set({ isPremium: value }),
  setViewMode: (value) => set({ viewMode: value }),
}));


