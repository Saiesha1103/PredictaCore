import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { Badge, Spinner, ErrorBanner } from '../components/ui';

const severityMeta = {
  critical: {
    border: 'border-l-red-500',
    bg: 'bg-red-900/10',
    icon: '🔴',
  },
  warning: {
    border: 'border-l-amber-500',
    bg: 'bg-amber-900/10',
    icon: '🟡',
  },
  info: {
    border: 'border-l-blue-500',
    bg: 'bg-blue-900/10',
    icon: '🔵',
  },
};

function severityVariant(s) {
  if (s === 'critical') return 'critical';
  if (s === 'warning') return 'warning';
  return 'info';
}

export default function AlertCenter({ onViewMachine })  {
  const { data: alerts, loading, error } = useApi('getAlerts');

  const [filter, setFilter] = useState('All');
  const [acknowledged, setAcknowledged] = useState({});

  // Normalize backend response
  const alertList = Array.isArray(alerts)
    ? alerts
    : Array.isArray(alerts?.alerts)
    ? alerts.alerts
    : Array.isArray(alerts?.data)
    ? alerts.data
    : [];

  if (loading) return <Spinner />;

  const list = alertList.filter(
    (a) => filter === 'All' || a.severity === filter.toLowerCase()
  );

  const unack = alertList.filter(
    (a) => !a.acknowledged && !acknowledged[a.id]
  ).length;

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#E6EDF3]">
            Alert Center
          </h1>

          <p className="text-sm text-[#8B949E] mt-1">
            {unack} unacknowledged alert
            {unack !== 1 ? 's' : ''} require attention
          </p>
        </div>

        <div className="flex items-center gap-2">
          {['All', 'Critical', 'Warning', 'Info'].map((f) => (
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
        </div>
      </div>

      <ErrorBanner message={error} />

      <div className="flex flex-col gap-3">
        {list.map((alert, index) => {
          const meta =
            severityMeta[alert.severity] || severityMeta.info;

          const isAck =
            alert.acknowledged ||
            acknowledged[alert.id || index];

          return (
            <div
              key={alert.id || index}
              className={`${meta.bg} border border-[#21262D] border-l-4 ${meta.border} rounded-xl p-4 grid grid-cols-[auto_1fr_auto] gap-3 items-start hover:border-[#30363D] transition-all ${
                isAck ? 'opacity-60' : ''
              }`}
            >
              <div className="text-xl mt-0.5">
                {meta.icon}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-bold text-sm text-[#E6EDF3]">
                    {alert.machine || alert.machineId || 'Machine'}
                  </span>

                  <Badge
                    variant={severityVariant(alert.severity)}
                  >
                    {alert.type || 'Alert'}
                  </Badge>

                  {isAck && (
                    <span className="text-[10px] text-[#6E7681] border border-[#21262D] rounded-full px-2 py-px">
                      Acknowledged
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#8B949E] leading-relaxed">
                  {alert.message || 'No message available'}
                </p>

                <div className="text-xs text-[#6E7681] mt-2">
                  {alert.time || 'Recently'}
                </div>
              </div>

              <div className="flex flex-col gap-2 items-end flex-shrink-0">
                {!isAck && (
                  <button
                    onClick={() =>
                      setAcknowledged((p) => ({
                        ...p,
                        [alert.id || index]: true,
                      }))
                    }
                    className="text-xs border border-[#21262D] text-[#8B949E] hover:border-blue-600 hover:text-blue-400 rounded-lg px-3 py-1.5 transition-all whitespace-nowrap"
                  >
                    Acknowledge
                  </button>
                )}

                <button
  className="text-xs text-[#6E7681] cursor-not-allowed"
>
  Machine Lookup Coming Soon
</button>
              </div>
            </div>
          );
        })}

        {list.length === 0 && (
          <div className="text-center py-16 text-[#6E7681]">
            <div className="text-4xl mb-3">✅</div>

            <div className="font-medium">
              No alerts in this category
            </div>
          </div>
        )}
      </div>
    </div>
  );
}