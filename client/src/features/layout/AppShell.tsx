import type { ReactNode } from 'react';
import { ProductNav } from '../products/ProductNav';
import { Header } from './Header';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen">
      {/* Desktop sidebar */}
      <aside
        className="hidden md:flex fixed left-0 top-0 h-screen w-[220px] flex-col z-20"
        style={{
          backgroundColor: 'var(--color-bg-secondary)',
          borderRight: '1px solid var(--color-border)',
        }}
      >
        <div className="px-4 pt-5 pb-3 shrink-0">
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ color: 'var(--color-accent)' }}
          >
            adge
          </span>
          <span
            className="ml-1.5 text-xs font-normal uppercase tracking-widest"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            intelligence
          </span>
        </div>
        <p
          className="px-4 pb-2 text-[11px] font-medium uppercase tracking-wider shrink-0"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Products
        </p>
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          <ProductNav />
        </nav>
        <p
          className="px-4 py-3 text-[11px] shrink-0"
          style={{
            color: 'var(--color-text-secondary)',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          v1.0.0
        </p>
      </aside>

      {/* Main content area */}
      <div className="md:ml-[220px] pb-16 md:pb-0 min-h-screen">
        <Header />
        {children}
      </div>

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-20 px-3 py-2"
        style={{
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        <ProductNav />
      </nav>
    </div>
  );
}
