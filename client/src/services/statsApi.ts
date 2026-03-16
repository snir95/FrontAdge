import type { StatSection, StatResponse } from '../types/api';
import { apiClient } from './apiClient';
import config from '../config.json';

export function fetchStat(
  section: StatSection,
  product: string,
  start: string,
  end: string,
): Promise<StatResponse> {
  const endpoint = config.api.endpoints.stats.replace(':section', section);
  return apiClient<StatResponse>(endpoint, { product, start, end });
}
