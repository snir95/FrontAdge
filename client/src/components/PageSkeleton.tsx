import type { CSSProperties } from 'react';

const block: CSSProperties = {
  backgroundColor: 'var(--color-bg-tertiary)',
  animation: 'skeleton-pulse 2s ease-in-out infinite',
};

export function PageSkeleton() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--color-bg-primary)' }}
    >
      <style>{`
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>

      {/* Sidebar placeholder */}
      <div
        className="hidden md:block fixed left-0 top-0 h-screen w-[220px]"
        style={{
          backgroundColor: 'var(--color-bg-secondary)',
          borderRight: '1px solid var(--color-border)',
        }}
      />

      {/* Header placeholder */}
      <div
        className="md:ml-[220px] h-14"
        style={{
          backgroundColor: 'var(--color-bg-secondary)',
          borderBottom: '1px solid var(--color-border)',
          ...block,
        }}
      />

      {/* Main content placeholder */}
      <div className="md:ml-[220px] p-4 md:p-6">
        {/* Stat card skeletons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-[100px] rounded-xl" style={block} />
          ))}
        </div>

        {/* Win card skeletons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="h-[280px] rounded-xl" style={block} />
          ))}
        </div>
      </div>
    </div>
  );
}
