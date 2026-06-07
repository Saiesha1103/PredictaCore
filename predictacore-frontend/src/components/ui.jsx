// ─── Badge ────────────────────────────────────────────────────────────────────
const badgeStyles = {
  healthy: 'bg-emerald-900/40 text-emerald-400 border border-emerald-800/50',
  warning: 'bg-amber-900/40 text-amber-400 border border-amber-800/50',
  critical: 'bg-red-900/40 text-red-400 border border-red-800/50',
  info:     'bg-blue-900/40 text-blue-400 border border-blue-800/50',
};
const dotColors = {
  healthy: 'bg-emerald-400', warning: 'bg-amber-400',
  critical: 'bg-red-400', info: 'bg-blue-400',
};

export function Badge({ variant = 'info', children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeStyles[variant] || badgeStyles.info}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotColors[variant] || dotColors.info}`} />
      {children}
    </span>
  );
}

// ─── MetricCard ───────────────────────────────────────────────────────────────
const valColors = {
  default: 'text-[#E6EDF3]',
  blue:    'text-blue-400',
  green:   'text-emerald-400',
  warn:    'text-amber-400',
  crit:    'text-red-400',
};

export function MetricCard({ label, value, delta, color = 'default', icon }) {
  return (
    <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-4 hover:border-[#30363D] transition-all duration-200 hover:shadow-lg hover:shadow-black/20">
      <div className="flex items-start justify-between mb-2">
        <div className="text-xs font-medium text-[#8B949E] uppercase tracking-wide">{label}</div>
        {icon && <div className="text-base opacity-60">{icon}</div>}
      </div>
      <div className={`text-2xl font-bold ${valColors[color] || valColors.default}`}>{value}</div>
      {delta && <div className="text-xs text-[#6E7681] mt-1">{delta}</div>}
    </div>
  );
}

// ─── ChartCard ────────────────────────────────────────────────────────────────
export function ChartCard({ title, subtitle, action, children }) {
  return (
    <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-4">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-sm font-bold text-[#E6EDF3]">{title}</div>
          {subtitle && <div className="text-xs text-[#8B949E] mt-0.5">{subtitle}</div>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

// ─── ProgressBar ─────────────────────────────────────────────────────────────
export function ProgressBar({ value, color = 'green' }) {
  const colors = { green: 'bg-emerald-500', yellow: 'bg-amber-500', red: 'bg-red-500' };
  return (
    <div className="h-1.5 bg-[#21262D] rounded-full overflow-hidden w-16">
      <div className={`h-full rounded-full ${colors[color]}`} style={{ width: `${value}%` }} />
    </div>
  );
}

// ─── Spinner ─────────────────────────────────────────────────────────────────
export function Spinner() {
  return (
    <div className="flex items-center justify-center h-40">
      <div className="w-8 h-8 border-2 border-[#21262D] border-t-blue-500 rounded-full animate-spin" />
    </div>
  );
}

// ─── PageHeader ───────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-[#E6EDF3]">{title}</h1>
      {subtitle && <p className="text-sm text-[#8B949E] mt-1">{subtitle}</p>}
    </div>
  );
}

// ─── ErrorBanner ─────────────────────────────────────────────────────────────
export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div className="mb-4 bg-amber-900/20 border border-amber-800/40 rounded-lg px-4 py-2 text-xs text-amber-400 flex items-center gap-2">
      <span>⚠️</span> {message}
    </div>
  );
}
