import type { ServerState } from '../types/api';
import { apiClient } from './apiClient';
import config from '../config.json';

export function fetchServerState(): Promise<ServerState> {
  return apiClient<ServerState>(config.api.endpoints.serverState);
}
