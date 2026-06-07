export default function Landing({ onEnterDashboard }) {
  return (
    <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0D1117]/90 backdrop-blur-xl border-b border-[#21262D] px-8 flex items-center justify-between h-16">
        <div className="flex items-center gap-2 font-bold text-sm cursor-pointer">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse-dot" />
          Predic<span className="text-blue-400">ta</span>Core
        </div>
        <div className="flex items-center gap-6">
          {['Features', 'How It Works'].map(l => (
  <button
    key={l}
    onClick={() => {
      const target =
        l === 'Features'
          ? 'features'
          : 'how-it-works';

      document
        .getElementById(target)
        ?.scrollIntoView({
          behavior: 'smooth',
        });
    }}
    className="text-sm font-medium text-[#8B949E] hover:text-[#E6EDF3] transition-colors"
  >
    {l}
  </button>
))}
          <button
            onClick={() => onEnterDashboard('dashboard')}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-px hover:shadow-lg hover:shadow-blue-900/30"
          >
            Launch Dashboard
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-8 py-24 grid grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-900/30 text-blue-400 border border-blue-800/40 rounded-full px-4 py-1.5 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse-dot" />
            AI-Powered Predictive Maintenance
          </div>
          <h1 className="font-serif text-5xl leading-[1.1] text-[#E6EDF3] mb-5 tracking-tight">
            Predict failures<br/><em className="text-blue-400 not-italic">before they happen</em>
          </h1>
          <p className="text-[#8B949E] text-lg leading-relaxed mb-8 max-w-md">
            ML-powered platform that monitors industrial equipment health in real time — giving maintenance teams a decisive edge.
          </p>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => onEnterDashboard('dashboard')}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-px hover:shadow-xl hover:shadow-blue-900/40"
            >
              Launch Dashboard →
            </button>
           <button
  onClick={() => onEnterDashboard('analytics')}
  className="bg-transparent border border-[#30363D] text-[#E6EDF3] hover:border-blue-500/50 rounded-lg px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-px"
>
  Explore Platform
</button>
          </div>
          <div className="flex gap-8 mt-10 pt-8 border-t border-[#21262D]">
            {[
              ['94.2%','Model Accuracy'],
  ['10,000+','Machines Monitored'],
  ['Real-Time','Predictive Alerts']
            ].map(([v,l]) => (
              <div key={l}>
                <div className="text-2xl font-bold text-[#E6EDF3]">{v}</div>
                <div className="text-xs text-[#8B949E] mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="bg-[#161B22] border border-[#21262D] rounded-2xl p-5 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs font-semibold text-[#8B949E]">FLEET OVERVIEW</div>
            <div className="text-xs bg-emerald-900/40 text-emerald-400 border border-emerald-800/40 rounded-full px-2.5 py-0.5 font-semibold">● Live</div>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[['10000','Total'],['8932','Healthy'],['1068','Critical']].map(([v,l],i) => (
              <div key={l} className="bg-[#0D1117] border border-[#21262D] rounded-xl p-3 text-center">
                <div className={`text-xl font-bold ${i===2?'text-red-400':i===1?'text-emerald-400':'text-[#E6EDF3]'}`}>{v}</div>
                <div className="text-[10px] text-[#8B949E] mt-0.5">{l}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-[#0D1117] border border-[#21262D] rounded-xl p-3 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex-shrink-0" style={{background:'conic-gradient(#10B981 0deg 288deg,#21262D 288deg)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                <div className="w-8 h-8 bg-[#0D1117] rounded-full flex items-center justify-center text-xs font-bold text-emerald-400">80</div>
              </div>
              <div className="text-xs text-[#8B949E] font-semibold">Health Score</div>
            </div>
            <div className="flex flex-col gap-1.5">
              {[
  ['🔴','Conveyor Motor #12 - High Temperature'],
  ['🔴','Pump Assembly #7 - Failure Risk 82%'],
  ['🟡','CNC Machine #4 - Torque Anomaly']
].map(([dot,msg]) => (
                <div key={msg} className="bg-[#0D1117] border border-[#21262D] rounded-lg px-2.5 py-1.5 text-[10px] text-[#8B949E] flex items-center gap-1.5">
                  <span>{dot}</span> {msg}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#0D1117] border border-[#21262D] rounded-xl p-3">
            <div className="text-[9px] text-[#6E7681] font-semibold uppercase tracking-widest mb-2">FAILURE TREND — 7 DAYS</div>
            <div className="flex items-end gap-1 h-8">
              {[55,70,45,90,60,50,75].map((h,i) => (
                <div key={i} className={`flex-1 rounded-t-sm transition-all ${h>=80?'bg-blue-500':'bg-blue-900/60'}`} style={{height:`${h}%`}} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trust band */}
      <div className="border-y border-[#21262D] bg-[#161B22]/50 py-8">
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center text-xs font-medium text-[#6E7681] uppercase tracking-widest mb-6">Trusted by leading manufacturers</div>
          <div className="flex justify-center gap-10 flex-wrap">
            {['⚙️ Siemens Industrial','🏭 ABB Automation','🔧 Honeywell PMC','⚡ Rockwell Automation','🛠 Emerson Electric','🏗 GE Digital'].map(l => (
              <div key={l} className="text-sm font-semibold text-[#6E7681]">{l}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2">Core Capabilities</div>
        <h2 className="font-serif text-4xl text-[#E6EDF3] mb-3 tracking-tight">Everything your team needs<br/>to stay ahead of failures</h2>
        <p className="text-[#8B949E] max-w-lg mb-12 leading-relaxed">PredictaCore combines industrial IoT sensor data with machine learning to give your maintenance team a decisive edge.</p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon:'📡', color:'bg-blue-900/30', title:'Machine Health Monitoring', desc:'Monitor temperature, torque, rotational speed, and tool wear in real time. Instant visibility across your entire plant floor.' },
            { icon:'🤖', color:'bg-emerald-900/30', title:'AI Failure Prediction', desc:'Random Forest model trained on millions of sensor readings predicts machine failures before breakdown — 94.2% accuracy.' },
            { icon:'🔑', color:'bg-amber-900/30', title:'Maintenance Intelligence', desc:'Prioritize maintenance using composite risk scoring and health metrics. Reduce reactive maintenance costs by up to 47%.' },
          ].map(f => (
            <div key={f.title} className="bg-[#161B22] border border-[#21262D] rounded-2xl p-6 hover:border-[#30363D] hover:-translate-y-1 transition-all cursor-default group">
              <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center text-2xl mb-5`}>{f.icon}</div>
              <div className="font-bold text-[#E6EDF3] mb-2">{f.title}</div>
              <p className="text-sm text-[#8B949E] leading-relaxed">{f.desc}</p>
              <div className="mt-4 text-sm font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">Learn more →</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div
  id="how-it-works"
  className="bg-[#161B22]/60 border-y border-[#21262D] py-20 px-8"
>
        <div className="max-w-5xl mx-auto">
          <div className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2">Process</div>
          <h2 className="font-serif text-4xl text-[#E6EDF3] mb-3 tracking-tight">From sensor to insight<br/>in milliseconds</h2>
          <p className="text-[#8B949E] mb-10">A five-step pipeline that turns raw machine data into actionable maintenance intelligence.</p>
          <div className="grid grid-cols-5 gap-3">
            {[
              ['1','Collect Sensor Data','Temperature, torque, RPM & tool wear sampled at 1Hz'],
              ['2','ML Analysis','Random Forest processes 12 engineered features per machine'],
              ['3','Risk Scores','Composite health score 0–100 with failure probability %'],
              ['4','Alert Operators','Push & email alerts with recommended actions'],
              ['5','Prevent Failure','Maintenance teams act before breakdowns happen'],
            ].map(([n,title,desc]) => (
              <div key={n} className="bg-[#0D1117] border border-[#21262D] rounded-xl p-4 text-center hover:border-blue-800/40 transition-all">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white mx-auto mb-3">{n}</div>
                <div className="text-xs font-semibold text-[#E6EDF3] mb-1.5">{title}</div>
                <div className="text-[10px] text-[#8B949E] leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 px-8 text-center">
        <div className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-3">Get Started Today</div>
        <h2 className="font-serif text-5xl text-[#E6EDF3] mb-4 tracking-tight">Stop reacting.<br/>Start predicting.</h2>
        <p className="text-[#8B949E] mb-8 max-w-md mx-auto leading-relaxed">Join 500+ manufacturing plants that prevent equipment failures before they happen with PredictaCore.</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => onEnterDashboard('dashboard')}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8 py-3.5 font-semibold transition-all hover:-translate-y-px hover:shadow-xl hover:shadow-blue-900/40"
          >
            Launch Dashboard →
          </button>
          <button
  onClick={() => onEnterDashboard('analytics')}
  className="border border-[#30363D] text-[#E6EDF3] hover:border-blue-500/50 rounded-lg px-8 py-3.5 font-semibold transition-all"
>
  Explore Analytics
</button>
        </div>
      </div>
    </div>
  );
}
