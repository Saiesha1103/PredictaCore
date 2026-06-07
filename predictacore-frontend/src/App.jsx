import { useState } from 'react';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import MachineHealth from './pages/MachineHealth';
import AlertCenter from './pages/AlertCenter';
import Analytics from './pages/Analytics';
import MachineDetails from './pages/MachineDetails';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Sidebar from './components/Sidebar';
import { useApi } from './hooks/useApi';

export default function App() {
  const [view, setView] = useState('landing');
const [page, setPage] = useState('dashboard');
const [selectedMachine, setSelectedMachine] = useState(null);

  const { data: alerts } = useApi('getAlerts');

 

  const alertList =
    Array.isArray(alerts)
      ? alerts
      : Array.isArray(alerts?.data)
        ? alerts.data
        : [];

  const unackCount = alertList.filter(
    (a) => !a.acknowledged
  ).length;

  const pages = {
    dashboard: <Dashboard />,
    health: (
  <MachineHealth
  onViewDetails={(machine) => {
    setSelectedMachine(machine);
    setPage('details');
  }}

  />
),
    alerts: (
  <AlertCenter
    onViewMachine={() => setPage('details')}
  />
),
    analytics: <Analytics />,
    details: (
  <MachineDetails
    machine={selectedMachine}
  />
),
    reports: <Reports />,
    settings: <Settings />,
  };

  if (view === 'landing') {
    return (
      <Landing
        onEnterDashboard={(p) => {
          setPage(p || 'dashboard');
          setView('app');
        }}
      />
    );
  }

  return (
    <div className="flex h-screen bg-[#0D1117] overflow-hidden">
      <Sidebar
        activePage={page}
        onNavigate={setPage}
        alertCount={unackCount}
      />

      <main className="flex-1 overflow-y-auto bg-[#0D1117]">
        {pages[page] || pages.dashboard}
      </main>
    </div>
  );
}