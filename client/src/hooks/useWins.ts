import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchWins } from '../services/winsApi';
import { useAppStore } from '../store/useAppStore';

export function useWins() {
  const selectedProduct = useAppStore((s) => s.selectedProduct);
  const dateRange = useAppStore((s) => s.dateRange);

  return useInfiniteQuery({
    queryKey: ['wins', selectedProduct, dateRange.start, dateRange.end],
    queryFn: ({ pageParam }) =>
      fetchWins(selectedProduct, pageParam, dateRange.start, dateRange.end),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.has_more ? lastPageParam + 1 : undefined,
    enabled: selectedProduct !== '',
  });
}
