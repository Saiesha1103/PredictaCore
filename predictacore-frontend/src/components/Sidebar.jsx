const navItems = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard', section: 'main' },
  { id: 'health',    icon: '🏭', label: 'Machine Health', section: 'main' },
  { id: 'alerts',    icon: '🔔', label: 'Alert Center', badge: true, section: 'main' },
  { id: 'analytics', icon: '📈', label: 'Analytics', section: 'main' },
  { id: 'details',   icon: '🔍', label: 'Machine Details', section: 'main' },
  { id: 'reports',   icon: '📋', label: 'Reports', section: 'management' },
  { id: 'settings',  icon: '⚙️', label: 'Settings', section: 'management' },
];

export default function Sidebar({ activePage, onNavigate, alertCount = 0 }) {
  return (
    <aside className="w-[220px] flex-shrink-0 bg-[#0D1117] border-r border-[#21262D] flex flex-col overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-[#21262D]">
        <div className="font-bold text-sm text-[#E6EDF3]">
          Predic<span className="text-blue-400">ta</span>Core
        </div>
        <div className="text-[10px] text-[#8B949E] mt-0.5">AI Maintenance Platform</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-3">
        <div className="text-[10px] font-semibold text-[#6E7681] tracking-widest uppercase px-2 mb-2">Main</div>
        {navItems.filter(i => i.section === 'main').map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 mb-0.5 text-left
              ${activePage === item.id
                ? 'bg-blue-600/20 text-blue-400 border border-blue-800/40'
                : 'text-[#8B949E] hover:bg-[#161B22] hover:text-[#E6EDF3]'
              }`}
          >
            <span className="text-base w-4 flex-shrink-0 text-center">{item.icon}</span>
            <span className="flex-1">{item.label}</span>
            {item.badge && alertCount > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold rounded-full px-1.5 py-px min-w-[18px] text-center">
                {alertCount}
              </span>
            )}
          </button>
        ))}

        <div className="text-[10px] font-semibold text-[#6E7681] tracking-widest uppercase px-2 mb-2 mt-4">Management</div>
        {navItems.filter(i => i.section === 'management').map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 mb-0.5 text-left
              ${activePage === item.id
                ? 'bg-blue-600/20 text-blue-400 border border-blue-800/40'
                : 'text-[#8B949E] hover:bg-[#161B22] hover:text-[#E6EDF3]'
              }`}
          >
            <span className="text-base w-4 flex-shrink-0 text-center">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-3 border-t border-[#21262D]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0">JD</div>
          <div>
            <div className="text-xs font-semibold text-[#E6EDF3]">{localStorage.getItem("profileName") || "John Doe"}</div>
            <div className="text-[10px] text-[#8B949E]">Maintenance Lead</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
