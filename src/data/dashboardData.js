export const MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];

export const NAV_ITEMS = [
  { label: "Dashboard", icon: "⊞" },
  { label: "Organization & Reg.", icon: "🏢" },
  { label: "Reporting", icon: "📊" },
  { label: "Billing", icon: "💳" },
  { label: "Account", icon: "👤" },
  { label: "Storage", icon: "🗄" },
  { label: "Settings", icon: "⚙" },
  { label: "Device Management", icon: "🖥" },
  { label: "Productivity Report", icon: "📈" },
];

export const CLOUD_STATS = [
  { icon: "👤", label: "Users", value: "3,836", change: 15, up: false },
  { icon: "👥", label: "Groups", value: "316", change: 23, up: true },
  { icon: "⬆", label: "Uploads", value: "316", change: 23, up: true },
  { icon: "🏢", label: "Departments", value: "316", change: 23, up: false },
];

export const DEVICE_STATS = [
  { icon: "🖥", label: "Number of Devices", value: "3,836", change: 15, up: true },
  { icon: "👤", label: "Users", value: "3,836", change: 15, up: false },
  { icon: "✉", label: "Emails", value: "316", change: 23, up: true },
  { icon: "📱", label: "Number of Apps", value: "316", change: 23, up: false },
];

export const PRODUCTIVITY_STATS = [
  { icon: "🕐", label: "Hours Productivity", value: "576 Hrs", change: 15, up: false },
  { icon: "📅", label: "Days Activity", value: "267 Days", change: 15, up: true },
  { icon: "👤", label: "Users", value: "3,836", change: 15, up: false },
  { icon: "🌐", label: "Web Activity", value: "178", change: 15, up: true },
];

export const FILE_SHARING_DATA = {
  public:   [55,45,60,52,80,70,65,58,48,55,50,42],
  link:     [30,25,35,28,45,38,40,32,28,30,28,25],
  org:      [15,18,22,18,28,25,22,20,18,20,18,15],
};

export const STORAGE_SEGMENTS = [
  { label: "Files",           pct: 30, color: "#f59e0b" },
  { label: "Folders",         pct: 20, color: "#8b5cf6" },
  { label: "Videos",          pct: 15, color: "#06b6d4" },
  { label: "Apps",            pct: 10, color: "#3b82f6" },
  { label: "Audios",          pct: 5,  color: "#10b981" },
  { label: "Miscellaneous",   pct: 10, color: "#6b7280" },
  { label: "Available Space", pct: 10, color: "#e5e7eb" },
];

export const ACTIVE_COUNTRIES = [
  { name: "United Kingdom", pct: 78, flag: "🇬🇧" },
  { name: "Nigeria",        pct: 67, flag: "🇳🇬" },
  { name: "UAE",            pct: 45, flag: "🇦🇪" },
  { name: "Canada",         pct: 59, flag: "🇨🇦" },
  { name: "United States",  pct: 78, flag: "🇺🇸" },
];

export const ONLINE_USERS = [
  { name:"Annette Black",    loc:"Ottawa, Canada",     org:"MSBM, Ottawa",    device:"🖥 Windows", activity:"Google Chrome",    time:"3h 12m", online:true },
  { name:"Floyd Miles",      loc:"Lagos, Nigeria",     org:"MSBM, Lagos",     device:"🖥 Windows", activity:"Instagram",         time:"2h 8m",  online:true },
  { name:"Ronald Richards",  loc:"Dubai, UAE",         org:"MSBM, Dubai",     device:"🍎 Mac",     activity:"Microsoft Teams",  time:"6h 45m", online:false },
  { name:"Guy Hawkins",      loc:"London, UK",         org:"MSBM, London",    device:"🖥 Windows", activity:"Google Chrome",    time:"1h 30m", online:true },
  { name:"Jane Cooper",      loc:"Frankfurt, Germany", org:"MSBM, Frankfurt", device:"🍎 Mac",     activity:"Google Chrome",    time:"9h 10m", online:true },
  { name:"Leslie Alexander", loc:"Rome, Italy",        org:"MSBM, Rome",      device:"🖥 Windows", activity:"YouTube",          time:"45m",    online:false },
];

export const APP_ACTIVITY = [
  { name:"Google Chrome",   icon:"🌐", users:34, hours:"3h 12m", date:"2024-06-26 16:32:49" },
  { name:"YouTube",         icon:"▶️", users:12, hours:"2h 8m",  date:"2024-05-26 12:45:41" },
  { name:"Microsoft Teams", icon:"💼", users:16, hours:"6h 45m", date:"2024-05-26 18:28:21" },
  { name:"WhatsApp",        icon:"💬", users:49, hours:"1h 30m", date:"2024-06-26 15:33:49" },
  { name:"Opera Mini",      icon:"🔴", users:3,  hours:"9h 10m", date:"2024-05-26 18:28:21" },
  { name:"Instagram",       icon:"📷", users:22, hours:"45m",    date:"2024-06-26 12:45:41" },
];

export const WEB_ACTIVITY = [
  { name:"Chrome",    pct:78, color:"#4285f4", icon:"🌐" },
  { name:"Gmail",     pct:61, color:"#ea4335", icon:"📧" },
  { name:"Firefox",   pct:40, color:"#ff9500", icon:"🦊" },
  { name:"Instagram", pct:78, color:"#e1306c", icon:"📷" },
  { name:"X.com",     pct:50, color:"#111827", icon:"✖" },
  { name:"Facebook",  pct:61, color:"#1877f2", icon:"📘" },
];

export const EMAIL_CHART_DATA = {
  sent:     [2000,2500,3000,2800,3500,4000,5000,4500,4000,3800,3500,3200],
  received: [1500,2000,2200,2100,2800,3200,3800,3500,3200,3000,2800,2500],
  unsent:   [500, 600, 700, 600, 800, 900, 1000,900, 800, 750, 700, 650],
};

export const INITIAL_SECTION_ORDER = [
  "cloudNetwork",
  "activeUsers",
  "deviceManagement",
  "productivityReport",
  "onlineUsers",
  "appActivity",
];
