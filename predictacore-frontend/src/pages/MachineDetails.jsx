import { useApi } from '../hooks/useApi';
import { ChartCard, MetricCard, Spinner, PageHeader } from '../components/ui';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const hours = Array.from({ length: 24 }, (_, i) => `${i}h`);

const tooltipStyle = {
  contentStyle: { background: '#161B22', border: '1px solid #21262D', borderRadius: 8, fontSize: 11, color: '#E6EDF3' },
  labelStyle: { color: '#8B949E' },
  cursor: { stroke: '#30363D' },
};

// Static sensor history for the featured machine M-034
const tempHistory    = [300,301,302,303,304,304,305,307,308,308,310,311,312,313,314,315,316,317,318,318,319,319,319,319.4];
const torqueHistory  = [38,39,40,40,41,42,43,44,46,47,49,50,52,53,55,57,58,59,60,61,62,62.5,63,63.2];
const rpmHistory     = [1900,1880,1860,1850,1830,1820,1800,1780,1760,1740,1720,1700,1680,1650,1620,1590,1560,1530,1500,1470,1440,1380,1310,1247];
const healthHistory7 = [72,68,62,55,45,33,22];
const days7          = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

const tempData    = hours.map((h, i) => ({ h, val: tempHistory[i]   }));
const torqueData  = hours.map((h, i) => ({ h, val: torqueHistory[i] }));
const rpmData     = hours.map((h, i) => ({ h, val: rpmHistory[i]   }));
const healthData  = days7.map((d, i) => ({ d, val: healthHistory7[i] }));

export default function MachineDetails({ machine }) {
  if (!machine) {
  return (
    <div className="p-6 text-white">
      No machine selected
    </div>
  );
}
  return (
    <div className="p-6 animate-fade-in">
      <PageHeader title="Machine Details" subtitle="Deep-dive sensor history and AI prediction" />

      {/* Machine summary header */}
      <div className="bg-[#161B22] border border-red-900/40 border-l-4 border-l-red-500 rounded-xl p-4 mb-4 grid grid-cols-[1fr_auto_auto] gap-4 items-center">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-xl font-bold text-[#E6EDF3]">{machine.machine_id}</span>
            <span className="bg-red-900/40 text-red-400 border border-red-800/40 text-xs font-semibold rounded-full px-2.5 py-0.5">● Critical</span>
          </div>
          <div className="text-sm text-[#8B949E]">CNC Milling Machine · Building 3 · Line 7</div>
          <div className="text-xs text-[#6E7681] mt-1">Last sensor reading: 2 minutes ago</div>
        </div>

        {/* AI prediction */}
        <div className="bg-[#0D1117] border border-[#21262D] rounded-xl p-4 text-center min-w-[160px]">
          <div className="text-xs font-semibold text-[#8B949E] uppercase tracking-wider mb-2">AI Prediction</div>
          <div className="text-4xl font-bold text-red-400">{Math.round(machine.failure_probability)}%</div>
          <div className="text-xs text-[#8B949E] mt-0.5">Failure Probability</div>
          <div className="text-xs text-red-400 font-semibold mt-2">{machine.risk_tier === 'Critical'
  ? '🔴 Schedule Immediate Maintenance'
  : machine.risk_tier === 'Warning'
  ? '🟡 Inspect System'
  : '🟢 Normal Operation'}</div>
          <div className="text-[10px] text-[#6E7681] mt-1">Random Forest · Confidence: 94%</div>
        </div>

        <div className="grid gap-3">
          <MetricCard
  label="Temperature"
  value={`${machine.temperature} K`}
  delta="↑ 9.4K above baseline"
  color="crit"
/>

<MetricCard
  label="Torque"
  value={`${machine.torque} Nm`}
  delta="↑ 23.2 Nm above norm"
  color="warn"
/>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <ChartCard title="Temperature History (24h)">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="h" tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} interval={5} />
              <YAxis tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="val" stroke="#EF4444" strokeWidth={2} dot={false} fill="rgba(239,68,68,.08)" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Torque Trend (24h)">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={torqueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="h" tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} interval={5} />
              <YAxis tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="val" stroke="#F59E0B" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ChartCard title="RPM History (24h)">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={rpmData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="h" tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} interval={5} />
              <YAxis tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="val" stroke="#2563EB" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Health Score Trend (7d)">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={healthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="d" tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0,100]} tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="val" stroke="#EF4444" strokeWidth={2} dot={{ fill: '#EF4444', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
