import { create } from 'zustand';

interface DateRange {
  start: string;
  end: string;
}

type Theme = 'light' | 'dark';

interface AppState {
  selectedProduct: string;
  dateRange: DateRange;
  theme: Theme;
  setProduct: (product: string) => void;
  setDateRange: (range: DateRange) => void;
  setTheme: (theme: Theme) => void;
}

function getDefaultDateRange(): DateRange {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 30);
  return {
    start: start.toISOString(),
    end: end.toISOString(),
  };
}

function getPersistedTheme(): Theme {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* localStorage unavailable */
  }
  return 'light';
}

export const useAppStore = create<AppState>()((set) => ({
  selectedProduct: '',
  dateRange: getDefaultDateRange(),
  theme: getPersistedTheme(),

  setProduct: (product) => set({ selectedProduct: product }),

  setDateRange: (range) => set({ dateRange: range }),

  setTheme: (theme) => {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* localStorage unavailable */
    }
    set({ theme });
  },
}));
