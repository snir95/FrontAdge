import type { WinsResponse } from '../types/api';
import { apiClient } from './apiClient';
import config from '../config.json';

export function fetchWins(
  product: string,
  page: number,
  start: string,
  end: string,
): Promise<WinsResponse> {
  return apiClient<WinsResponse>(config.api.endpoints.wins, {
    product,
    page: String(page),
    start,
    end,
  });
}
