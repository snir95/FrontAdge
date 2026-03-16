import { useState } from 'react';
import type { Ad } from '../../types/api';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

interface WinCardProps {
  ad: Ad;
}

export function WinCard({ ad }: WinCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="win-card-hover"
      style={{
        backgroundColor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      {imgError ? (
        <div
          className="h-[180px] flex items-center justify-center text-sm"
          style={{
            backgroundColor: 'var(--color-bg-tertiary)',
            color: 'var(--color-text-secondary)',
          }}
        >
          No preview
        </div>
      ) : (
        <img
          src={ad.imageUrl}
          alt={ad.title}
          className="w-full h-[180px] object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            setImgError(true);
          }}
        />
      )}

      <div className="p-3">
        <p
          className="text-sm font-medium truncate mb-1"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {ad.title}
        </p>
        <p
          className="text-xs mb-3"
          style={{
            color: 'var(--color-text-secondary)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {ad.description}
        </p>
        <div className="flex items-center justify-between">
          <span
            className="text-xs"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {formatDate(ad.launched)}
          </span>
          <span
            className="text-xs font-medium"
            style={{
              color:
                ad.duplications > 0
                  ? 'var(--color-accent)'
                  : 'var(--color-text-secondary)',
            }}
          >
            &times;{ad.duplications} uses
          </span>
        </div>
      </div>
    </div>
  );
}
