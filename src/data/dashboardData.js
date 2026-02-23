export const MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
export const MONTHS_EMAIL = ["JAN","FEB","MARCH","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];

export const CLOUD_STATS = [
  { label: "Users",       value: "3,836", change: "15%", up: false, iconType: "user"   },
  { label: "Groups",      value: "316",   change: "23%", up: true,  iconType: "group"  },
  { label: "Uploads",     value: "316",   change: "23%", up: true,  iconType: "upload" },
  { label: "Departments", value: "316",   change: "23%", up: false, iconType: "dept"   },
];

export const STORAGE_SEGMENTS = [
  { label: "Files",           pct: 25, color: "#F5A623" },
  { label: "Folders",         pct: 18, color: "#8E44AD" },
  { label: "Videos",          pct: 15, color: "#27AE60" },
  { label: "Apps",            pct: 12, color: "#2471A3" },
  { label: "Audios",          pct: 10, color: "#1ABC9C" },
  { label: "Miscellaneous",   pct: 10, color: "#95A5A6" },
  { label: "Available Space", pct: 10, color: "#D5D8DC" },
];

export const FILE_SHARING = {
  public: [45,38,52,42,75,85,68,55,42,50,45,38],
  link:   [28,22,32,25,42,35,38,28,25,28,25,22],
  org:    [18,15,20,16,28,22,20,18,15,18,16,14],
};

export const ACTIVE_COUNTRIES = [
  { name: "United Kingdom",         pct: 78, flag: "🇬🇧" },
  { name: "Nigeria",                pct: 67, flag: "🇳🇬" },
  { name: "UAE",                    pct: 45, flag: "🇦🇪" },
  { name: "Canada",                 pct: 59, flag: "🇨🇦" },
  { name: "United States of America", pct: 78, flag: "🇺🇸" },
];

export const DEVICE_STATS = [
  { label: "Number Of Devices", value: "3,836", change: "15%", up: true,  iconType: "device" },
  { label: "Users",             value: "3,836", change: "15%", up: false, iconType: "user"   },
  { label: "Emails",            value: "316",   change: "23%", up: true,  iconType: "email"  },
  { label: "Number of Apps",    value: "316",   change: "23%", up: false, iconType: "apps"   },
];

export const PRODUCTIVITY_STATS = [
  { label: "Hours Productivity",   value: "576 Hrs",        change: "15%", up: false, iconType: "clock" },
  { label: "Days Activity",        value: "267 Days",        change: "15%", up: true,  iconType: "cal"   },
  { label: "Users",                value: "3,836",          change: "15%", up: false, iconType: "user"  },
  { label: "Web Activity",         value: "178 Activities", change: "15%", up: true,  iconType: "web"   },
];

export const EMAIL_DATA = {
  sent:     [1200,1800,2400,2200,2800,3200,5000,4200,3800,3400,3000,2800],
  received: [800, 1200,1800,1600,2200,2600,3800,3200,2800,2600,2200,2000],
  unsent:   [200, 300, 400, 350, 500, 600, 800, 700, 600, 550, 500, 450],
};

export const ONLINE_USERS = [
  { name:"Annette Black",    loc:"Ottawa, Canada",     org:"MSBM, Ottawa",    device:"Windows", activity:"Google Chrome",  time:"3 hours 12 minutes",  online:true  },
  { name:"Floyd Miles",      loc:"Lagos, Nigeria",     org:"MSBM, Lagos",     device:"Windows", activity:"Instagram",       time:"2 hours 8 minutes",   online:true  },
  { name:"Ronald Richards",  loc:"Dubai, UAE",         org:"MSBM, Dubai",     device:"Mac",     activity:"Microsoft Teams", time:"6 hours 45 minutes",  online:false },
  { name:"Guy Hawkins",      loc:"London, UK",         org:"MSBM, London",    device:"Windows", activity:"Google Chrome",  time:"1 hour 30 minutes",   online:true  },
  { name:"Jane Cooper",      loc:"Frankfurt, Germany", org:"MSBM, Frankfurt", device:"Mac",     activity:"Google Chrome",  time:"9 hours 10 minutes",  online:true  },
  { name:"Leslie Alexander", loc:"Rome, Italy",        org:"MSBM, Rome",      device:"Windows", activity:"YouTube",         time:"45 minutes",          online:false },
  { name:"Annette Black",    loc:"Calgary, Canada",    org:"MSBM, Calgary",   device:"Linux",   activity:"Opera Mini",      time:"45 minutes",          online:false },
  { name:"Floyd Miles",      loc:"Mumbai, India",      org:"MSBM, Mumbai",    device:"Mac",     activity:"WhatsApp",        time:"45 minutes",          online:true  },
  { name:"Cody Fisher",      loc:"Lagos, Nigeria",     org:"MSBM, Lagos",     device:"Windows", activity:"Microsoft Teams", time:"45 minutes",          online:true  },
  { name:"Dianne Russell",   loc:"London, UK",         org:"MSBM, London",    device:"Linux",   activity:"YouTube",         time:"45 minutes",          online:false },
];

export const APP_ACTIVITY = [
  { name:"Google Chrome",   color:"#4285F4", users:34, hours:"3 hours 12 minutes",  date:"2024-06-26 16:32:49" },
  { name:"YouTube",         color:"#FF0000", users:12, hours:"2 hours 8 minutes",   date:"2024-05-26 12:45:41" },
  { name:"Microsoft Teams", color:"#6264A7", users:16, hours:"6 hours 45 minutes",  date:"2024-05-26 18:28:21" },
  { name:"WhatsApp",        color:"#25D366", users:49, hours:"1 hour 30 minutes",   date:"2024-06-26 15:33:49" },
  { name:"Opera Mini",      color:"#FF1B2D", users:3,  hours:"9 hours 10 minutes",  date:"2024-05-26 18:28:21" },
  { name:"Instagram",       color:"#E1306C", users:22, hours:"45 minutes",          date:"2024-06-26 12:45:41" },
];

export const WEB_ACTIVITY = [
  { name:"Chrome",    pct:78, color:"#4CAF50", time:"5 hours 12 minutes" },
  { name:"Gmail",     pct:61, color:"#4CAF50", time:"2 hours 24 minutes" },
  { name:"Firefox",   pct:40, color:"#FF9800", time:"40 minutes"         },
  { name:"Instagram", pct:78, color:"#4CAF50", time:"5 hours 8 minutes"  },
  { name:"X.com",     pct:50, color:"#4CAF50", time:"1 hours 8 minutes"  },
  { name:"Facebook",  pct:61, color:"#4CAF50", time:"3 hours 1 minute"   },
];

export const INITIAL_ORDER = [
  "cloudNetwork", "deviceManagement", "productivityReport", "onlineUsers", "appActivity"
];
