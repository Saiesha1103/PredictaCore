const BASE = 'http://localhost:3000/api';

async function fetchJSON(endpoint) {
  const res = await fetch(`${BASE}${endpoint}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  getDashboard: () => fetchJSON('/dashboard'),
  getMachines:  () => fetchJSON('/machines'),
  getAlerts:    () => fetchJSON('/alerts'),
  getAnalytics: () => fetchJSON('/analytics'),
};

// Fallback mock data used when backend is unreachable
export const mockData = {
  dashboard: {
    totalMachines: 247, healthy: 198, warning: 37, critical: 12,
    activeAlerts: 7, avgHealthScore: 78.4, predictedFailures: 4,
    avgTemperature: 304, avgTorque: 39.8,
    healthTrend: [82,80,79,81,77,75,78],
    failurePredicted: [3,2,4,5,3,2,4],
    failureActual: [1,2,3,4,2,1,3],
    tempReadings: [300,302,305,308,310,304,307],
    torqueReadings: [36,38,40,45,42,39,44],
    riskDistribution: { healthy: 198, warning: 37, critical: 12 },
  },
  machines: [
    { id:'M-034', health:22, risk:'Critical', failProb:82, temp:319.4, torque:63.2, rpm:1247, toolWear:218, status:'Failure Alert' },
    { id:'M-087', health:31, risk:'Critical', failProb:71, temp:315.7, torque:58.4, rpm:1389, toolWear:196, status:'High Temp' },
    { id:'M-156', health:44, risk:'Warning',  failProb:53, temp:308.2, torque:51.3, rpm:1567, toolWear:143, status:'Torque Anomaly' },
    { id:'M-201', health:62, risk:'Warning',  failProb:31, temp:305.1, torque:44.7, rpm:1723, toolWear:98,  status:'Warning' },
    { id:'M-012', health:88, risk:'Healthy',  failProb:8,  temp:301.3, torque:38.2, rpm:1892, toolWear:42,  status:'Normal' },
    { id:'M-055', health:91, risk:'Healthy',  failProb:5,  temp:299.8, torque:36.1, rpm:1945, toolWear:21,  status:'Normal' },
    { id:'M-178', health:85, risk:'Healthy',  failProb:11, temp:302.5, torque:39.8, rpm:1867, toolWear:67,  status:'Normal' },
    { id:'M-093', health:76, risk:'Healthy',  failProb:18, temp:303.9, torque:41.2, rpm:1801, toolWear:89,  status:'Normal' },
    { id:'M-142', health:55, risk:'Warning',  failProb:42, temp:306.8, torque:47.9, rpm:1634, toolWear:128, status:'Warning' },
    { id:'M-067', health:94, risk:'Healthy',  failProb:3,  temp:298.7, torque:35.4, rpm:1978, toolWear:15,  status:'Normal' },
  ],
  alerts: [
    { id:1, severity:'critical', machine:'M-034', type:'Failure Imminent', message:'Failure probability at 82%. Temperature critical at 319.4K. Immediate maintenance required.', time:'2 min ago', acknowledged:false },
    { id:2, severity:'critical', machine:'M-087', type:'High Temperature',  message:'Temperature exceeded upper control limit at 315.7K. Possible bearing failure.', time:'14 min ago', acknowledged:false },
    { id:3, severity:'warning',  machine:'M-156', type:'Torque Anomaly',    message:'Torque readings 23% above baseline. Inspect transmission assembly.', time:'31 min ago', acknowledged:false },
    { id:4, severity:'warning',  machine:'M-201', type:'Health Declining',  message:'Health score dropped 18 points over 48 hours. Schedule predictive maintenance.', time:'1 hr ago',  acknowledged:true },
    { id:5, severity:'info',     machine:'M-142', type:'Tool Wear',         message:'Tool wear approaching 70% of service life. Plan replacement in next maintenance window.', time:'2 hr ago', acknowledged:false },
    { id:6, severity:'warning',  machine:'M-093', type:'RPM Fluctuation',   message:'Rotational speed varying ±120 RPM. Check belt tension and motor mounts.', time:'3 hr ago', acknowledged:true },
    { id:7, severity:'info',     machine:'M-178', type:'Scheduled Maint.',  message:'M-178 scheduled maintenance due in 48 hours. Assign technician and prep parts.', time:'5 hr ago', acknowledged:true },
  ],
  analytics: {
    healthDistribution: [12,18,29,86,102],
    failurePredicted30: [2,3,2,4,3,5,4,3,2,4,5,4,3,2,3,4,5,4,3,2,3,4,4,5,4,3,2,3,4,4],
    failureActual30:    [1,2,2,3,2,4,3,3,2,3,4,3,3,2,2,4,4,3,2,2,3,3,3,4,3,2,2,2,3,3],
    tempDistribution:   [18,62,89,54,17,7],
    torqueDistribution: [5,44,112,59,22,5],
  },
};
