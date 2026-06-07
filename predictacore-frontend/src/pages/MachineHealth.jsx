import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { Badge, ProgressBar, Spinner, PageHeader, ErrorBanner } from '../components/ui';

function riskVariant(risk) {
  if (risk === 'Critical' || risk === 'High') return 'critical';
  if (risk === 'Warning' || risk === 'Medium') return 'warning';
  return 'healthy';
}

function progressColor(h) {
  if (h < 40) return 'red';
  if (h < 65) return 'yellow';
  return 'green';
}

export default function MachineHealth({ onViewDetails }) {
 const { data: machines, loading, error } = useApi('getMachines');

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const machineList =
    Array.isArray(machines)
      ? machines
      : Array.isArray(machines?.machines)
      ? machines.machines
      : Array.isArray(machines?.data?.machines)
      ? machines.data.machines
      : Array.isArray(machines?.data)
      ? machines.data
      : [];

  if (loading) return <Spinner />;

  const filters = ['All', 'Healthy', 'Warning', 'Critical'];

  const list = machineList.filter((m) => {
    const machineId =
      m.machine_id ||
      m.id ||
      m.machineId ||
      m.Machine_ID ||
      '';

    const risk =
      m.risk_tier ||
      m.risk ||
      m.riskLevel ||
      m.Risk_Level ||
      'Healthy';
    const matchSearch = machineId
      .toString()
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === 'All' || risk === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader
        title="Machine Health Center"
        subtitle="Real-time health monitoring across all assets"
      />

      <ErrorBanner message={error} />

      <div className="bg-[#161B22] border border-[#21262D] rounded-xl overflow-hidden">

        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#21262D] flex-wrap">
          <input
            className="flex-1 max-w-xs bg-[#0D1117] border border-[#21262D] rounded-lg px-3 py-1.5 text-xs text-[#E6EDF3] placeholder-[#6E7681] focus:outline-none focus:border-blue-600 transition-colors"
            placeholder="Search machine ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border
                ${
                  filter === f
                    ? 'bg-blue-600/20 text-blue-400 border-blue-800/50'
                    : 'text-[#8B949E] border-[#21262D] hover:border-[#30363D] hover:text-[#E6EDF3]'
                }`}
            >
              {f}
            </button>
          ))}

          <div className="ml-auto text-xs text-[#8B949E]">
            {list.length} machines
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#0D1117]">
                {[
                  'Machine ID',
                  'Health Score',
                  'Risk Level',
                  'Fail Prob.',
                  'Action ',
                  'Temp (K)',
                  'Torque (Nm)',
                  'RPM',
                  'Tool Wear',
                  'Status',
                  ''
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-[10px] font-semibold text-[#8B949E] uppercase tracking-wider px-4 py-2.5 border-b border-[#21262D] whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {list.map((m, index) => {
                const machineId =
                m.machine_id ||
                m.id ||
                m.machineId ||
                m.Machine_ID ||
  `machine-${index}`;


const health = Math.max(
  0,
  Math.round(
    100 - (
      m.failure_probability ??
      0
    )
  )
);

const risk =
  m.risk_tier ||
  m.risk ||
  m.riskLevel ||
  m.Risk_Level ||
  'Healthy';

const failProb = Math.round(
  m.failure_probability ??
  m.failProb ??
  m.failureProbability ??
  m.Failure_Probability ??
  0
);
let action = 'Normal Operation';

if (risk === 'Critical') {
  action = 'Schedule Maintenance';
}
else if (risk === 'Warning') {
  action = 'Inspect System';
}

const temp =
  m.temperature ??
  m.process_temperature ??
  m.air_temperature ??
  m.temp ??
  '-';
const torque =
  m.torque ||
  m.Torque ||
  '-';

const rpm =
  m.rpm ??
  m.rotational_speed ??
  m.Rotational_Speed ??
  '-';

const toolWear =
  m.tool_wear ??
  m.toolWear ??
  m.tool_wear ??
  '-';
                return (
                  <tr
                    key={machineId}
                    className="border-b border-[#21262D] hover:bg-[#1C2128] transition-colors group"
                  >
                    <td className="px-4 py-3 text-sm font-bold text-[#E6EDF3]">
                      {machineId}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[#E6EDF3']">
                          {health}
                        </span>
                        <ProgressBar
                          value={health}
                          color={progressColor(health)}
                        />
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <Badge variant={riskVariant(risk)}>
                        {risk}
                      </Badge>
                    </td>

                    <td
                      className={`px-4 py-3 text-sm font-semibold ${
                        failProb >= 70
                          ? 'text-red-400'
                          : failProb >= 40
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {failProb}%
                    </td>
                    <td className="px-4 py-3">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    risk === 'Critical'
                    ? 'bg-red-900/30 text-red-400'
                    : risk === 'Warning'
                    ? 'bg-yellow-900/30 text-yellow-400'
                    : 'bg-green-900/30 text-green-400'
                    }`}
  >
                    {action}
                    </span>
                    </td>

                    <td className="px-4 py-3 text-sm text-[#E6EDF3]">
                      {temp}
                    </td>

                    <td className="px-4 py-3 text-sm text-[#E6EDF3]">
                      {torque}
                    </td>

                    <td className="px-4 py-3 text-sm text-[#E6EDF3]">
                      {rpm}
                    </td>

                    <td className="px-4 py-3 text-sm text-[#E6EDF3]">
                      {toolWear}
                    </td>

                    <td className="px-4 py-3">
                      <Badge variant={riskVariant(risk)}>
                        {risk}
                      </Badge>
                    </td>

                    <td className="px-4 py-3">
                      <button
                        onClick={() =>
                          onViewDetails && onViewDetails(m)
                        }
                        className="text-xs text-blue-400 hover:text-blue-300 opacity-0 group-hover:opacity-100 transition-all font-medium"
                      >
                        Details →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}