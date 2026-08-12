export interface NavItem {
  path: string;
  label: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { path: '/transazioni', label: 'Transazioni', icon: 'receipt_long' },
  { path: '/categorie', label: 'Categorie', icon: 'category' },
  { path: '/report', label: 'Report', icon: 'bar_chart' },
];
