export type CategoryGroup = 'fixed' | 'variable' | 'cash';

export interface Category {
  id: string;
  group: CategoryGroup;
  name: string;
}

export interface CategoryGroupMeta {
  group: CategoryGroup;
  label: string;
  tag: string;
  icon: string;
  iconColorClass: string;
  dotColorClass: string;
}

export const CATEGORY_GROUP_META: Record<CategoryGroup, CategoryGroupMeta> = {
  fixed: {
    group: 'fixed',
    label: 'Fisse',
    tag: 'Base',
    icon: 'lock',
    iconColorClass: 'text-secondary',
    dotColorClass: 'bg-secondary',
  },
  variable: {
    group: 'variable',
    label: 'Variabili',
    tag: 'Flessibile',
    icon: 'sync_alt',
    iconColorClass: 'text-on-tertiary-container',
    dotColorClass: 'bg-on-tertiary-container',
  },
  cash: {
    group: 'cash',
    label: 'Contanti',
    tag: 'Liquido',
    icon: 'account_balance_wallet',
    iconColorClass: 'text-surface-tint',
    dotColorClass: 'bg-surface-tint',
  },
};
