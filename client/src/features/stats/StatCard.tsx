import type { CSSProperties } from 'react';
import type { StatSection } from '../../types/api';
import { useStats } from '../../hooks/useStats';

function formatLabel(section: StatSection): string {
  return section
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
}

const cardStyle: CSSProperties = {
  backgroundColor: 'var(--color-bg-secondary)',
  border: '1px solid var(--color-border)',
  borderRadius: 12,
};

const skeletonBar: CSSProperties = {
  backgroundColor: 'var(--color-bg-tertiary)',
  animation: 'skeleton-pulse 2s ease-in-out infinite',
};

interface StatCardProps {
  section: StatSection;
}

export function StatCard({ section }: StatCardProps) {
  const { data, isLoading, isError } = useStats(section);
  const label = formatLabel(section);

  if (isLoading) {
    return (
      <div style={cardStyle} className="p-5 card-hover">
        <style>{`
          @keyframes skeleton-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
        `}</style>
        <div className="h-3 w-20 rounded mb-3" style={skeletonBar} />
        <div className="h-8 w-3/5 rounded mb-3" style={skeletonBar} />
        <div className="h-3 w-24 rounded" style={skeletonBar} />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div style={cardStyle} className="p-5 card-hover">
        <p
          className="text-[13px] mb-1"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {label}
        </p>
        <p
          className="text-[32px] font-bold leading-tight mb-2"
          style={{ color: 'var(--color-text-primary)' }}
        >
          --
        </p>
        <p className="text-xs" style={{ color: 'var(--color-negative)' }}>
          unavailable
        </p>
      </div>
    );
  }

  const trendColor =
    data.trend > 0
      ? 'var(--color-positive)'
      : data.trend < 0
        ? 'var(--color-negative)'
        : 'var(--color-text-secondary)';

  const trendIcon = data.trend > 0 ? '▲' : data.trend < 0 ? '▼' : '';

  return (
    <div style={cardStyle} className="p-5 card-hover">
      <p
        className="text-[13px] mb-1"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        {label}
      </p>
      <p
        className="text-[32px] font-bold leading-tight mb-2"
        style={{ color: 'var(--color-text-primary)' }}
      >
        {data.current.toLocaleString()}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium" style={{ color: trendColor }}>
          {trendIcon} {data.trend}
        </span>
        <span
          className="text-xs"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Benchmark: {data.benchmark.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
