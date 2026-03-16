import type { ProductsResponse } from '../types/api';
import { apiClient } from './apiClient';
import config from '../config.json';

export function fetchProducts(): Promise<ProductsResponse> {
  return apiClient<ProductsResponse>(config.api.endpoints.products);
}
