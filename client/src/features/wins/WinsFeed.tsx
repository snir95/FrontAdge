import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';
import { useWins } from '../../hooks/useWins';
import { WinCard } from './WinCard';

const skeletonStyle: CSSProperties = {
  backgroundColor: 'var(--color-bg-tertiary)',
  animation: 'skeleton-pulse 2s ease-in-out infinite',
};

function WinCardSkeleton() {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      <div className="h-[180px]" style={skeletonStyle} />
      <div className="p-3">
        <div className="h-4 w-3/4 rounded mb-2" style={skeletonStyle} />
        <div className="h-3 w-full rounded mb-1" style={skeletonStyle} />
        <div className="h-3 w-2/3 rounded" style={skeletonStyle} />
      </div>
    </div>
  );
}

export function WinsFeed() {
  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = useWins();

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <>
        <style>{`
          @keyframes skeleton-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
        `}</style>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }, (_, i) => (
            <WinCardSkeleton key={i} />
          ))}
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <div className="py-12 text-center">
        <p className="mb-3" style={{ color: 'var(--color-negative)' }}>
          Could not load ads.
        </p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 text-sm rounded-md"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-accent-text)',
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  const ads = data?.pages.flatMap((page) => page.ads) ?? [];

  if (ads.length === 0) {
    return (
      <p
        className="py-12 text-center text-sm"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        No ads found for this selection.
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {ads.map((ad) => (
          <WinCard key={ad.id} ad={ad} />
        ))}
      </div>

      <div ref={sentinelRef} className="h-4" />

      {isFetchingNextPage && (
        <p
          className="py-4 text-center text-sm"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Loading more...
        </p>
      )}
    </>
  );
}
