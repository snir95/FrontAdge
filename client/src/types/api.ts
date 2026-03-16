export type StatSection =
  | 'active-ads'
  | 'ads-launched'
  | 'new-hooks'
  | 'creative-lifespan';

export interface ServerState {
  status: string;
  timestamp: string;
  uptime: number;
}

export interface ProductsResponse {
  products: string[];
}

export interface StatResponse {
  section: string;
  current: number;
  trend: number;
  benchmark: number;
}

export interface Ad {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  launched: string;
  duplications: number;
}

export interface WinsResponse {
  ads: Ad[];
  has_more: boolean;
}
