export type TransactionType = 'income' | 'expense';

/**
 * Le 4 classificazioni coincidono con i 3 gruppi della tassonomia categorie
 * (fixed/variable/cash) più "entrate", così Ledger, Report e Categorie
 * condividono lo stesso linguaggio.
 */
export type TransactionCategory = 'spese_fisse' | 'spese_variabili' | 'prelievo' | 'entrate';

export interface Transaction {
  id: string;
  date: string; // ISO date (yyyy-MM-dd)
  description: string;
  amount: number; // sempre positivo
  type: TransactionType;
  category: TransactionCategory;
}

export const CATEGORY_LABELS: Record<TransactionCategory, string> = {
  entrate: 'Entrate',
  spese_fisse: 'Spese Fisse',
  spese_variabili: 'Spese Variabili',
  prelievo: 'Prelievo e Piccole Spese - Contanti',
};

export const CATEGORY_ICONS: Record<TransactionCategory, string> = {
  entrate: 'payments',
  spese_fisse: 'home',
  spese_variabili: 'shopping_cart',
  prelievo: 'local_atm',
};

export const EXPENSE_CATEGORIES: TransactionCategory[] = ['spese_fisse', 'spese_variabili', 'prelievo'];
