import type { User, MetricCard, ChartData, Activity } from './types';

export const metrics: MetricCard[] = [
  { label: 'Total Revenue', value: '$48,295', change: 12.5, icon: '💰' },
  { label: 'Active Users', value: '2,847', change: 8.2, icon: '👥' },
  { label: 'Conversion Rate', value: '3.24%', change: -2.1, icon: '📊' },
  { label: 'Avg. Session', value: '4m 32s', change: 5.7, icon: '⏱️' },
];

export const revenueData: ChartData[] = [
  { label: 'Jan', value: 32000 },
  { label: 'Feb', value: 28000 },
  { label: 'Mar', value: 35000 },
  { label: 'Apr', value: 41000 },
  { label: 'May', value: 38000 },
  { label: 'Jun', value: 45000 },
  { label: 'Jul', value: 48295 },
];

export const trafficData: ChartData[] = [
  { label: 'Direct', value: 35 },
  { label: 'Organic', value: 28 },
  { label: 'Referral', value: 18 },
  { label: 'Social', value: 12 },
  { label: 'Email', value: 7 },
];

export const users: User[] = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@company.com', role: 'Admin', status: 'Active', lastActive: '2 min ago', avatar: 'SC' },
  { id: '2', name: 'Marcus Johnson', email: 'marcus@company.com', role: 'Editor', status: 'Active', lastActive: '15 min ago', avatar: 'MJ' },
  { id: '3', name: 'Emily Rodriguez', email: 'emily@company.com', role: 'Viewer', status: 'Active', lastActive: '1 hr ago', avatar: 'ER' },
  { id: '4', name: 'David Kim', email: 'david@company.com', role: 'Editor', status: 'Active', lastActive: '3 hrs ago', avatar: 'DK' },
  { id: '5', name: 'Lisa Wang', email: 'lisa@company.com', role: 'Admin', status: 'Active', lastActive: '5 hrs ago', avatar: 'LW' },
  { id: '6', name: 'James Miller', email: 'james@company.com', role: 'Viewer', status: 'Inactive', lastActive: '2 days ago', avatar: 'JM' },
  { id: '7', name: 'Olivia Taylor', email: 'olivia@company.com', role: 'Editor', status: 'Active', lastActive: '30 min ago', avatar: 'OT' },
  { id: '8', name: 'Alex Patel', email: 'alex@company.com', role: 'Viewer', status: 'Inactive', lastActive: '5 days ago', avatar: 'AP' },
];

export const activities: Activity[] = [
  { id: '1', user: 'Sarah Chen', action: 'created', target: 'new project "Q3 Campaign"', time: '2 min ago', avatar: 'SC' },
  { id: '2', user: 'Marcus Johnson', action: 'updated', target: 'user permissions for Team B', time: '15 min ago', avatar: 'MJ' },
  { id: '3', user: 'Emily Rodriguez', action: 'deployed', target: 'v2.4.1 to production', time: '1 hr ago', avatar: 'ER' },
  { id: '4', user: 'David Kim', action: 'deleted', target: '3 archived reports', time: '3 hrs ago', avatar: 'DK' },
  { id: '5', user: 'Lisa Wang', action: 'commented on', target: 'API integration task', time: '5 hrs ago', avatar: 'LW' },
];
