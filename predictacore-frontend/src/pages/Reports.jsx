import { PageHeader } from '../components/ui';
import { useApi } from '../hooks/useApi';

const reports = [
  { icon: '📅', color: 'bg-blue-900/30',    title: 'Weekly Maintenance Report',    desc: 'Machine health summary, alert history, and maintenance actions for the past 7 days' },
  { icon: '📆', color: 'bg-emerald-900/30', title: 'Monthly Fleet Report',          desc: 'Comprehensive fleet health analysis with trend data and maintenance KPIs for the month' },
  { icon: '🤖', color: 'bg-red-900/30',     title: 'Failure Prediction Report',     desc: 'AI prediction accuracy, predicted vs actual failures, and model performance metrics' },
  { icon: '🔧', color: 'bg-amber-900/30',   title: 'Maintenance Action Report',     desc: 'Scheduled vs completed maintenance tasks, MTTR, MTBF, and cost-savings analysis' },
  { icon: '📊', color: 'bg-purple-900/30',  title: 'Sensor Analytics Report',       desc: 'Temperature, torque, RPM and tool wear statistical analysis with control chart data' },
  { icon: '⚙️', color: 'bg-[#21262D]',      title: 'Custom Report Builder',         desc: 'Build a custom report by selecting machines, date ranges, sensors, and metrics', custom: true },
];

export default function Reports() {
  const { data: machines } = useApi('getMachines');
  function downloadCSV(title, machines) {
  const machineList = machines?.machines || [];

  const csv = [
    [
      'Machine ID',
      'Health Score',
      'Risk Tier',
      'Failure Probability',
      'Temperature',
      'Torque',
      'RPM',
      'Tool Wear'
    ],
    ...machineList.map(m => [
      m.machine_id,
      m.health_score,
      m.risk_tier,
      m.failure_probability,
      m.temperature,
      m.torque,
      m.rpm,
      m.tool_wear
    ])
  ]
    .map(row => row.join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.replace(/\s+/g, '_')}.csv`;

  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader title="Reports" subtitle="Generate and download maintenance reports" />
      <div className="grid grid-cols-1 gap-3">
        {reports.map(r => (
          <div key={r.title} className="bg-[#161B22] border border-[#21262D] rounded-xl p-4 flex items-center gap-4 hover:border-[#30363D] transition-all group">
            <div className={`w-12 h-12 ${r.color} rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>{r.icon}</div>
            <div className="flex-1">
              <div className="font-bold text-sm text-[#E6EDF3] mb-0.5">{r.title}</div>
              <div className="text-xs text-[#8B949E] leading-relaxed">{r.desc}</div>
            </div>
       <button
  onClick={() => {
    if (r.custom) {
      const reportName = prompt(
        'Enter report name:',
        'Custom_Report'
      );

      if (reportName) {
        downloadCSV(reportName, machines);
      }
    } else {
      downloadCSV(r.title, machines);
    }
  }}
  className={`flex-shrink-0 text-xs font-semibold px-4 py-2 rounded-lg border transition-all
    ${
      r.custom
        ? 'bg-blue-600 text-white border-transparent hover:bg-blue-700'
        : 'border-[#21262D] text-[#8B949E] hover:border-blue-600 hover:text-blue-400'
    }`}
>
  {r.custom ? 'Build →' : '↓ Download'}
</button>
          </div>
        ))}
      </div>
    </div>
  );
}
