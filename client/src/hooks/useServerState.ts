import { useQuery } from '@tanstack/react-query';
import { fetchServerState } from '../services/serverStateApi';

export function useServerState() {
  return useQuery({
    queryKey: ['server-state'],
    queryFn: fetchServerState,
    refetchInterval: 30_000,
  });
}
