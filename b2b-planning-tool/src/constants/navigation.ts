export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}

export const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    path: '/dashboard',
  },
  {
    id: 'accounts',
    label: 'My Accounts',
    icon: 'Users',
    path: '/accounts',
  },
  {
    id: 'planning',
    label: 'Planning',
    icon: 'Target',
    path: '/planning',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: 'BarChart3',
    path: '/analytics',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'Settings',
    path: '/settings',
  },
];
