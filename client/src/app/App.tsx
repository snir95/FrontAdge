import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { AppShell } from '../features/layout/AppShell';

function App() {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <AppShell>
      <main className="p-4 md:p-6">
        <Outlet />
      </main>
    </AppShell>
  );
}

export default App;
