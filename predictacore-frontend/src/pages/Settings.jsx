import { useState } from 'react';
import { PageHeader } from '../components/ui';

function SettingsCard({ title, children }) {
  return (
    <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-5">
      <div className="font-bold text-sm text-[#E6EDF3] mb-4">{title}</div>
      {children}
    </div>
  );
}

function FormGroup({ label, children }) {
  return (
    <div className="mb-3">
      <label className="block text-xs font-medium text-[#8B949E] mb-1.5">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full bg-[#0D1117] border border-[#21262D] rounded-lg px-3 py-2 text-sm text-[#E6EDF3] focus:outline-none focus:border-blue-600 transition-colors";

function Toggle({ defaultOn = false }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn(v => !v)}
      className={`w-10 h-5 rounded-full transition-all relative ${on ? 'bg-blue-600' : 'bg-[#21262D]'}`}
    >
      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${on ? 'left-5' : 'left-0.5'}`} />
    </button>
  );
}

function SaveBtn({ label = 'Save' }) {
  return (
    <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg px-4 py-2 transition-all">
      {label}
    </button>
  );
}

export default function Settings() {

  const [name, setName] = useState(
  localStorage.getItem("profileName") || "John Doe"
);

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader title="Settings" subtitle="Manage your account and platform preferences" />
      <div className="grid grid-cols-2 gap-4">

        <SettingsCard title="Profile Settings">
          <FormGroup label="Full Name">
            <input
  className={inputCls}
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
          </FormGroup>
          <FormGroup label="Email">
            <input className={inputCls} defaultValue="john.doe@plant.com" type="email" />
          </FormGroup>
          <FormGroup label="Role">
            <input className={inputCls} defaultValue="Maintenance Lead" />
          </FormGroup>
          <FormGroup label="Plant Location">
            <input className={inputCls} defaultValue="Facility A — Building 3" />
          </FormGroup>
          <button
  onClick={() => {
    localStorage.setItem("profileName", name);
    alert("Profile saved!");
  }}
  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg px-4 py-2 transition-all"
>
  Save Profile
</button>
        </SettingsCard>

        <SettingsCard title="Notification Settings">
          {[
            ['Critical Failure Alerts', 'Push & email for critical events', true],
            ['Warning Alerts', 'Email for warning-level events', true],
            ['Daily Digest', 'Morning summary email', false],
            ['Scheduled Maintenance Reminders', '48h advance notice', true],
            ['Model Performance Alerts', 'Alert when accuracy drops below threshold', false],
          ].map(([label, sub, on]) => (
            <div key={label} className="flex items-center justify-between py-2.5 border-b border-[#21262D] last:border-0">
              <div>
                <div className="text-xs font-medium text-[#E6EDF3]">{label}</div>
                <div className="text-[10px] text-[#8B949E]">{sub}</div>
              </div>
              <Toggle defaultOn={on} />
            </div>
          ))}
          <SaveBtn label="Save Notifications" />
        </SettingsCard>

        <SettingsCard title="Prediction Threshold Settings">
          <FormGroup label="Critical Failure Threshold (%)">
            <input className={inputCls} defaultValue="60" type="number" />
          </FormGroup>
          <FormGroup label="Warning Threshold (%)">
            <input className={inputCls} defaultValue="30" type="number" />
          </FormGroup>
          <FormGroup label="Health Score Critical Limit">
            <input className={inputCls} defaultValue="40" type="number" />
          </FormGroup>
          <FormGroup label="Temperature UCL (K)">
            <input className={inputCls} defaultValue="310" type="number" />
          </FormGroup>
          <FormGroup label="Torque UCL (Nm)">
            <input className={inputCls} defaultValue="50" type="number" />
          </FormGroup>
          <SaveBtn label="Save Thresholds" />
        </SettingsCard>

        <SettingsCard title="Platform Preferences">
          <FormGroup label="Dashboard Refresh Rate">
            <select className={inputCls}>
              <option>Real-time (1s)</option><option>5 seconds</option><option>30 seconds</option><option>1 minute</option>
            </select>
          </FormGroup>
          <FormGroup label="Default Date Range">
            <select className={inputCls}>
              <option>Last 7 days</option><option>Last 30 days</option><option>Last 90 days</option>
            </select>
          </FormGroup>
          <FormGroup label="Temperature Unit">
            <select className={inputCls}>
              <option>Kelvin (K)</option><option>Celsius (°C)</option><option>Fahrenheit (°F)</option>
            </select>
          </FormGroup>
          <div className="flex items-center justify-between py-2.5 mt-1">
            <div>
              <div className="text-xs font-medium text-[#E6EDF3]">Dark Mode</div>
              <div className="text-[10px] text-[#8B949E]">Currently active</div>
            </div>
            <Toggle defaultOn={true} />
          </div>
          <SaveBtn label="Save Preferences" />
        </SettingsCard>

      </div>
    </div>
  );
}
