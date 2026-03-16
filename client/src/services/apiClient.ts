import config from '../config.json';

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiClient<T>(
  endpoint: string,
  params?: Record<string, string>,
): Promise<T> {
  const url = new URL(endpoint, config.api.baseUrl);

  if (params) {
    url.search = new URLSearchParams(params).toString();
  }

  const fullUrl = url.toString();
  console.log(`[API →] GET ${fullUrl}`);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), config.api.timeout);

  try {
    const response = await fetch(fullUrl, {
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(`[API ✗] ${response.status} ${fullUrl}`);
      throw new ApiError(response.status, response.statusText);
    }

    const data = (await response.json()) as T;
    console.log(`[API ✓] ${response.status} ${fullUrl}`, data);
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    console.error(`[API ✗] ${fullUrl}`, error);
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
