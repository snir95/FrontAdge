import type { StatSection } from '../../types/api';
import { StatCard } from './StatCard';

const sections: StatSection[] = [
  'active-ads',
  'ads-launched',
  'new-hooks',
  'creative-lifespan',
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {sections.map((section) => (
        <StatCard key={section} section={section} />
      ))}
    </div>
  );
}
