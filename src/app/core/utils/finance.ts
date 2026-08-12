import { Transaction } from '../models/transaction.model';

export function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function addMonths(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1);
}

export function monthRange(date: Date): { start: string; end: string } {
  return { start: toIso(startOfMonth(date)), end: toIso(endOfMonth(date)) };
}

export function sumAmount(transactions: Transaction[]): number {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}

export function sumIncome(transactions: Transaction[]): number {
  return sumAmount(transactions.filter((t) => t.type === 'income'));
}

export function sumExpenses(transactions: Transaction[]): number {
  return sumAmount(transactions.filter((t) => t.type === 'expense'));
}

export function savingsRate(income: number, expenses: number): number {
  if (income <= 0) return 0;
  return ((income - expenses) / income) * 100;
}

/** Variazione percentuale rispetto al periodo precedente; null se non calcolabile. */
export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return ((current - previous) / previous) * 100;
}

const MONTH_LABELS_IT = [
  'Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic',
];

export function monthLabelIt(date: Date): string {
  return MONTH_LABELS_IT[date.getMonth()];
}
