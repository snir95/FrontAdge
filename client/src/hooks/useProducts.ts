import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../services/productsApi';
import { useAppStore } from '../store/useAppStore';

export function useProducts() {
  const selectedProduct = useAppStore((s) => s.selectedProduct);
  const setProduct = useAppStore((s) => s.setProduct);

  const query = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (query.data && !selectedProduct) {
      const first = query.data.products[0];
      if (first) {
        console.log('[Store] Auto-selecting first product:', first);
        setProduct(first);
      }
    }
  }, [query.data, selectedProduct, setProduct]);

  return query;
}
