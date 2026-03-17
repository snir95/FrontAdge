import type { CSSProperties } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useServerState } from '../../hooks/useServerState';

function toDateValue(iso: string): string {
  return iso.slice(0, 10);
}

function formatTime(timestamp: string): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function Header() {
  const dateRange = useAppStore((s) => s.dateRange);
  const setDateRange = useAppStore((s) => s.setDateRange);
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const { data: serverState } = useServerState();

  const inputStyle: CSSProperties = {
    backgroundColor: 'var(--color-bg-tertiary)',
    color: 'var(--color-text-primary)',
    border: '1px solid var(--color-border)',
  };

  return (
    <header
      className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-4 md:px-6 py-3"
      style={{
        backgroundColor: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border)',
        boxShadow: '0 1px 0 var(--color-border)',
      }}
    >
      {/* Wordmark */}
      <div className="flex items-baseline gap-1 shrink-0">
        <span
          className="text-[18px] font-semibold"
          style={{ color: 'var(--color-accent)', letterSpacing: '0.04em' }}
        >
          adge
        </span>
        <span
          className="text-sm"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          intelligence
        </span>
      </div>

      {/* Date range picker */}
      <div className="flex items-center gap-2 order-3 md:order-none w-full md:w-auto">
        <input
          type="date"
          value={toDateValue(dateRange.start)}
          max={toDateValue(dateRange.end)}
          onChange={(e) => {
            const newStart = e.target.value;
            if (newStart > toDateValue(dateRange.end)) return;
            setDateRange({
              ...dateRange,
              start: new Date(newStart).toISOString(),
            });
          }}
          className="px-2.5 py-1.5 text-sm rounded-md outline-none flex-1 md:flex-none"
          style={inputStyle}
        />
        <span
          className="text-sm"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          –
        </span>
        <input
          type="date"
          value={toDateValue(dateRange.end)}
          min={toDateValue(dateRange.start)}
          onChange={(e) => {
            const newEnd = e.target.value;
            if (newEnd < toDateValue(dateRange.start)) return;
            setDateRange({
              ...dateRange,
              end: new Date(newEnd).toISOString(),
            });
          }}
          className="px-2.5 py-1.5 text-sm rounded-md outline-none flex-1 md:flex-none"
          style={inputStyle}
        />
      </div>

      {/* Right side — divider, last updated, theme toggle */}
      <div className="flex items-center gap-3 shrink-0">
        <div
          className="hidden md:block w-px h-5"
          style={{ backgroundColor: 'var(--color-border)', margin: '0 12px' }}
        />
        {serverState && (
          <span
            className="text-xs hidden sm:inline"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Updated {formatTime(serverState.timestamp)}
          </span>
        )}
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="text-xl leading-none p-1.5 rounded-md transition-colors"
          style={{
            color: 'var(--color-text-primary)',
            backgroundColor: 'transparent',
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor =
              'var(--color-bg-tertiary)')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = 'transparent')
          }
          aria-label="Toggle theme"
        >
          {theme === 'light' ? '☽' : '☀'}
        </button>
      </div>
    </header>
  );
}
