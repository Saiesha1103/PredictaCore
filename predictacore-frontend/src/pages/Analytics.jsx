import { useApi } from '../hooks/useApi';
import { ChartCard, Spinner, PageHeader, ErrorBanner } from '../components/ui';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const tooltipStyle = {
  contentStyle: { background: '#161B22', border: '1px solid #21262D', borderRadius: 8, fontSize: 11, color: '#E6EDF3' },
  labelStyle: { color: '#8B949E' },
  cursor: { stroke: '#30363D' },
};

export default function Analytics() {
  const { data, loading, error } = useApi('getAnalytics');
  if (!data) return <Spinner />;

 

  if (loading) return <Spinner />;

  const d = data;
  const healthBins    = ['0-20','21-40','41-60','61-80','81-100'];


const healthDistData =
  data?.health_distribution?.map(item => ({
    range: item.bin,
    count: item.count
  })) || [];
  const healthColors   = ['#EF4444','#EF4444','#F59E0B','#10B981','#10B981'];

  const days30         = Array.from({ length: 30 }, (_, i) => String(i + 1));
  const failData =
  data?.failure_trend_30d?.map(item => ({
    day: item.day,
    predicted: item.predicted_count,
    actual: item.actual_count
  })) || [];

  const tempBins    = ['290-295','295-300','300-305','305-310','310-315','315-320'];
  const tempData =
  data?.temperature_distribution?.distribution?.map(item => ({
    range: item.bin,
    count: item.count
  })) || [];

  const torqueBins  = ['0-15','15-30','30-45','45-55','55-65','65+'];
  const torqueData =
  data?.torque_distribution?.distribution?.map(item => ({
    range: item.bin,
    count: item.count
  })) || [];
  const torqueColors = ['#10B981','#10B981','#10B981','#F59E0B','#EF4444','#EF4444'];

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader title="Analytics" subtitle="Fleet performance and predictive insights" />
      <ErrorBanner message={error} />

      <div className="grid grid-cols-2 gap-3 mb-3">
        <ChartCard title="Health Score Distribution" subtitle="Machine count by health band">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={healthDistData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="range" tick={{ fill: '#8B949E', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8B949E', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="count" radius={[4,4,0,0]}>
                {healthDistData.map((_, i) => <Cell key={i} fill={healthColors[i]} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Failure Prediction Accuracy" subtitle="30-day predicted vs actual">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={failData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="day" tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
              <YAxis tick={{ fill: '#8B949E', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="predicted" stroke="#2563EB" strokeWidth={1.5} dot={false} strokeDasharray="4 2" name="Predicted" />
              <Line type="monotone" dataKey="actual"    stroke="#EF4444" strokeWidth={1.5} dot={false} name="Actual" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ChartCard title="Temperature Distribution" subtitle="Fleet temperature spread (K)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="range" tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8B949E', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="count" fill="#2563EB" fillOpacity={0.7} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Torque Distribution" subtitle="Fleet torque spread (Nm)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={torqueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
              <XAxis dataKey="range" tick={{ fill: '#8B949E', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8B949E', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="count" radius={[4,4,0,0]}>
                {torqueData.map((_, i) => <Cell key={i} fill={torqueColors[i]} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
