import { useQuery } from '@tanstack/react-query';
import type { StatSection } from '../types/api';
import { fetchStat } from '../services/statsApi';
import { useAppStore } from '../store/useAppStore';

export function useStats(section: StatSection) {
  const selectedProduct = useAppStore((s) => s.selectedProduct);
  const dateRange = useAppStore((s) => s.dateRange);

  return useQuery({
    queryKey: ['stats', selectedProduct, dateRange.start, dateRange.end, section],
    queryFn: () =>
      fetchStat(section, selectedProduct, dateRange.start, dateRange.end),
    enabled: selectedProduct !== '',
  });
}
