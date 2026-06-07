import { useApi } from '../hooks/useApi';
import { MetricCard, ChartCard, Spinner, PageHeader, ErrorBanner } from '../components/ui';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

const tooltipStyle = {
  contentStyle: {
    background: '#161B22',
    border: '1px solid #21262D',
    borderRadius: 8,
    fontSize: 11,
    color: '#E6EDF3'
  },
  labelStyle: { color: '#8B949E' },
  cursor: { stroke: '#30363D' },
};

export default function Dashboard() {
  const { data, loading, error } = useApi('getDashboard');

  if (loading) return <Spinner />;

 const s = data?.summary || {};

  const healthData =
  data?.health_trend?.map(item => ({
    day: item.label,
    score: item.avg_health_score
  })) || [];

  const failureData =
  data?.failure_trend?.map(item => ({
    day: item.label,
    predicted: item.predicted_count,
    actual: item.actual_count
  })) || [];

  const sensorData =
  data?.sensor_trend?.map(item => ({
    day: item.label,
    temp: item.avg_temperature,
    torque: item.avg_torque
  })) || [];
  const riskData = [
  {
    name: 'Healthy',
    value: data?.risk_distribution?.healthy?.count || 0,
    color: '#10B981'
  },
  {
    name: 'Warning',
    value: data?.risk_distribution?.warning?.count || 0,
    color: '#F59E0B'
  },
  {
    name: 'Critical',
    value: data?.risk_distribution?.critical?.count || 0,
    color: '#EF4444'
  }
];

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader
        title="Dashboard"
        subtitle={`Last updated: just now · ${s.total_machines || 0} machines monitored`}
      />

      <ErrorBanner message={error} />

      {/* Row 1 */}
      <div className="grid grid-cols-5 gap-3 mb-3">
        <MetricCard
          label="Total Machines"
          value={s.total_machines || 0}
          delta="↑ 3 added this week"
        />

        <MetricCard
          label="Healthy"
          value={s.healthy_count || 0}
          delta={
            s.total_machines
              ? `${((s.healthy_count / s.total_machines) * 100).toFixed(1)}% of fleet`
              : '0% of fleet'
          }
          color="green"
        />

        <MetricCard
          label="Warning"
          value={s.warning_count || 0}
          delta="↑ 5 from yesterday"
          color="warn"
        />

        <MetricCard
          label="Critical"
          value={s.critical_count || 0}
          delta="Requires action"
          color="crit"
        />

        <MetricCard
          label="Active Alerts"
          value={s.active_alerts || 0}
          delta={`${s.unacknowledged_alerts || 0} unacknowledged`}
          color="blue"
        />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-5 gap-3 mb-4">
        <MetricCard
          label="Avg Health Score"
          value={s.avg_health_score || 0}
          delta={`${s.model_accuracy || 0}% model accuracy`}
        />

        <MetricCard
          label="Predicted Failures"
          value={s.predicted_failures_72h || 0}
          delta="Next 72 hours"
          color="crit"
        />

        <MetricCard
          label="Avg Temperature"
          value={`${s.avg_process_temperature || 0} K`}
          delta="Normal range"
        />

        <MetricCard
          label="Avg Torque"
          value={`${s.avg_torque || 0} Nm`}
          delta="↑ 2.1 Nm anomaly"
        />
        <MetricCard
          label="Model Accuracy"
          value={`${s.model_accuracy || 0}%`}
          delta="Random Forest Model"
          color="green"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <ChartCard
          title="Health Score Trend"
          subtitle="7-day rolling average"
        >
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={healthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis
                dataKey="day"
                tick={{ fill: '#8B949E', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[60,100]}
                tick={{ fill: '#8B949E', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip {...tooltipStyle} />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#2563EB"
                strokeWidth={2}
                dot={{ fill: '#2563EB', r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Failure Predictions"
          subtitle="Predicted vs actual failures"
        >
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={failureData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis
                dataKey="day"
                tick={{ fill: '#8B949E', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#8B949E', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip {...tooltipStyle} />
              <Bar
                dataKey="predicted"
                fill="#2563EB"
                fillOpacity={0.4}
                radius={[2,2,0,0]}
              />
              <Bar
                dataKey="actual"
                fill="#EF4444"
                fillOpacity={0.4}
                radius={[2,2,0,0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <ChartCard
            title="Sensor Performance"
            subtitle="Temperature & torque readings"
          >
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={sensorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />

                <XAxis
                  dataKey="day"
                  tick={{ fill: '#8B949E', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  yAxisId="left"
                  tick={{ fill: '#8B949E', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: '#8B949E', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip {...tooltipStyle} />

                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="temp"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                  name="Temp (K)"
                />

                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="torque"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                  name="Torque (Nm)"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard
          title="Risk Distribution"
          subtitle="Fleet health breakdown"
        >
          <div className="flex gap-3 flex-wrap mb-3">
            {riskData.map((r) => (
  <div
    key={r.name}
    className="flex items-center gap-1.5 text-xs text-[#8B949E]"
  >
    <span
      className="w-2.5 h-2.5 rounded-sm"
      style={{ background: r.color }}
    />

    {r.name}
    {r.name === 'Healthy' &&
      ` (${data?.risk_distribution?.healthy?.pct || 0}%)`}
    {r.name === 'Warning' &&
      ` (${data?.risk_distribution?.warning?.pct || 0}%)`}
    {r.name === 'Critical' &&
      ` (${data?.risk_distribution?.critical?.pct || 0}%)`}
  </div>
))}
          </div>

          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie
                data={riskData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                dataKey="value"
                strokeWidth={0}
              >
                {riskData.map((r, i) => (
                  <Cell key={i} fill={r.color} />
                ))}
              </Pie>

              <Tooltip {...tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}