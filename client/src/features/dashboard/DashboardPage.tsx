import { StatsGrid } from '../stats/StatsGrid';
import { WinsFeed } from '../wins/WinsFeed';

export default function DashboardPage() {
  return (
    <>
      <p
        className="text-[16px] font-medium mb-4"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        Quick Stats
      </p>
      <StatsGrid />

      <hr
        className="my-8 border-0"
        style={{ borderTop: '1px solid var(--color-border)' }}
      />

      <p className="text-[16px] font-medium mb-4">
        <span style={{ color: 'var(--color-text-secondary)' }}>
          Ad Discovery{' '}
        </span>
        <span style={{ color: 'var(--color-accent)' }}>Quick Wins</span>
      </p>
      <WinsFeed />
    </>
  );
}
