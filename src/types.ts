export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'Active' | 'Inactive';
  lastActive: string;
  avatar: string;
}

export interface MetricCard {
  label: string;
  value: string;
  change: number;
  icon: string;
}

export interface ChartData {
  label: string;
  value: number;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  avatar: string;
}

export type Page = 'dashboard' | 'users' | 'analytics' | 'settings';
