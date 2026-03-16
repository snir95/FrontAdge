import { useProducts } from '../../hooks/useProducts';
import { useAppStore } from '../../store/useAppStore';

function LoadingSkeleton() {
  return (
    <>
      <div className="hidden md:flex flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-8 w-full rounded-md animate-pulse"
            style={{ backgroundColor: 'var(--color-bg-tertiary)' }}
          />
        ))}
      </div>
      <div className="flex md:hidden gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-7 w-16 rounded-full animate-pulse shrink-0"
            style={{ backgroundColor: 'var(--color-bg-tertiary)' }}
          />
        ))}
      </div>
    </>
  );
}

export function ProductNav() {
  const { data, isLoading, isError } = useProducts();
  const selectedProduct = useAppStore((s) => s.selectedProduct);
  const setProduct = useAppStore((s) => s.setProduct);

  if (isLoading) return <LoadingSkeleton />;

  if (isError) {
    return (
      <p
        className="text-sm px-2 py-1"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        Failed to load products
      </p>
    );
  }

  const products = data?.products ?? [];

  return (
    <>
      {/* Desktop — vertical list with accent left-border */}
      <div className="hidden md:flex flex-col gap-0.5">
        {products.map((product) => {
          const active = product === selectedProduct;
          return (
            <button
              key={product}
              onClick={() => setProduct(product)}
              className="text-left px-3 py-2 text-sm rounded-md transition-colors w-full"
              style={{
                color: active
                  ? 'var(--color-accent)'
                  : 'var(--color-text-primary)',
                backgroundColor: active
                  ? 'var(--color-bg-tertiary)'
                  : 'transparent',
                borderLeft: active
                  ? '2px solid var(--color-accent)'
                  : '2px solid transparent',
              }}
            >
              {product}
            </button>
          );
        })}
      </div>

      {/* Mobile — horizontal scrollable pills */}
      <div className="flex md:hidden gap-2 overflow-x-auto">
        {products.map((product) => {
          const active = product === selectedProduct;
          return (
            <button
              key={product}
              onClick={() => setProduct(product)}
              className="px-3 py-1.5 text-sm rounded-full whitespace-nowrap shrink-0 transition-colors"
              style={{
                color: active
                  ? 'var(--color-accent-text)'
                  : 'var(--color-text-primary)',
                backgroundColor: active
                  ? 'var(--color-accent)'
                  : 'var(--color-bg-tertiary)',
              }}
            >
              {product}
            </button>
          );
        })}
      </div>
    </>
  );
}
