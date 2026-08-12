import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { CategoryGroup } from '../../core/models/category.model';
import { TransactionService } from '../../core/services/transaction.service';
import {
  addMonths,
  monthLabelIt,
  percentChange,
  savingsRate,
  sumExpenses,
  sumIncome,
  toIso,
} from '../../core/utils/finance';
import { StackedBarChart, StackedBarDatum } from '../../shared/components/stacked-bar-chart/stacked-bar-chart';
import { LineChart, LinePoint } from '../../shared/components/line-chart/line-chart';
import { CATEGORY_LABELS, Transaction } from '../../core/models/transaction.model';

type PeriodKey = 'ytd' | '12m' | 'q1' | 'q2' | 'q3' | 'q4';

const QUARTER_LABELS = ['Gen - Mar', 'Apr - Giu', 'Lug - Set', 'Ott - Dic'];

interface MonthBucket {
  key: string;
  label: string;
  fixed: number;
  variable: number;
  cash: number;
  income: number;
}

@Component({
  selector: 'app-reports',
  imports: [CurrencyPipe, DecimalPipe, StackedBarChart, LineChart],
  templateUrl: './reports.html',
})
export class Reports {
  private readonly txService = inject(TransactionService);

  private readonly now = new Date();
  private readonly year = this.now.getFullYear();

  protected readonly periodOptions: Array<{ key: PeriodKey; label: string }> = [
    { key: 'ytd', label: 'Da Inizio Anno (YTD)' },
    { key: '12m', label: 'Ultimi 12 Mesi' },
    { key: 'q1', label: `${QUARTER_LABELS[0]} ${this.year}` },
    { key: 'q2', label: `${QUARTER_LABELS[1]} ${this.year}` },
    { key: 'q3', label: `${QUARTER_LABELS[2]} ${this.year}` },
    { key: 'q4', label: `${QUARTER_LABELS[3]} ${this.year}` },
  ];

  protected readonly selectedPeriod = signal<PeriodKey>('ytd');
  protected readonly activeGroup = signal<CategoryGroup | null>(null);

  private readonly range = computed(() => {
    const key = this.selectedPeriod();
    if (key === '12m') {
      return { start: toIso(addMonths(this.now, -11)), end: toIso(this.now) };
    }
    if (key.startsWith('q')) {
      const quarter = Number(key[1]);
      const startMonth = (quarter - 1) * 3;
      const start = new Date(this.year, startMonth, 1);
      const end = new Date(this.year, startMonth + 3, 0);
      return { start: toIso(start), end: toIso(end) };
    }
    // ytd
    return { start: toIso(new Date(this.year, 0, 1)), end: toIso(this.now) };
  });

  private readonly rangeTransactions = computed(() =>
    this.txService.inRange(this.range().start, this.range().end)
  );

  private readonly monthBuckets = computed<MonthBucket[]>(() => {
    const buckets = new Map<string, MonthBucket>();
    for (const t of this.rangeTransactions()) {
      const key = t.date.slice(0, 7); // yyyy-MM
      if (!buckets.has(key)) {
        const [y, m] = key.split('-').map(Number);
        buckets.set(key, { key, label: monthLabelIt(new Date(y, m - 1, 1)), fixed: 0, variable: 0, cash: 0, income: 0 });
      }
      const bucket = buckets.get(key)!;
      if (t.type === 'income') {
        bucket.income += t.amount;
      } else if (t.category === 'spese_fisse') {
        bucket.fixed += t.amount;
      } else if (t.category === 'spese_variabili') {
        bucket.variable += t.amount;
      } else if (t.category === 'prelievo') {
        bucket.cash += t.amount;
      }
    }
    return [...buckets.values()].sort((a, b) => a.key.localeCompare(b.key));
  });

  protected readonly chartData = computed<StackedBarDatum[]>(() =>
    this.monthBuckets().map((b) => ({ label: b.label, fixed: b.fixed, variable: b.variable, cash: b.cash }))
  );

  protected readonly avgMonthlySpend = computed(() => {
    const buckets = this.monthBuckets();
    if (buckets.length === 0) return 0;
    const total = buckets.reduce((sum, b) => sum + b.fixed + b.variable + b.cash, 0);
    return total / buckets.length;
  });

  protected readonly avgSpendDelta = computed(() => {
    const buckets = this.monthBuckets();
    if (buckets.length < 2) return null;
    const half = Math.floor(buckets.length / 2);
    const firstHalf = buckets.slice(0, half);
    const secondHalf = buckets.slice(half);
    const avg = (list: MonthBucket[]) =>
      list.reduce((sum, b) => sum + b.fixed + b.variable + b.cash, 0) / list.length;
    return percentChange(avg(secondHalf), avg(firstHalf));
  });

  protected readonly quarterlyPoints = computed<LinePoint[]>(() => {
    const points: LinePoint[] = [];
    for (let q = 1; q <= 4; q++) {
      const startMonth = (q - 1) * 3;
      const start = toIso(new Date(this.year, startMonth, 1));
      const end = toIso(new Date(this.year, startMonth + 3, 0));
      const tx = this.txService.inRange(start, end);
      if (tx.length === 0) continue;
      const income = sumIncome(tx);
      const expenses = sumExpenses(tx);
      points.push({ label: QUARTER_LABELS[q - 1], value: Math.round(savingsRate(income, expenses)) });
    }
    return points;
  });

  protected readonly ytdSavingsRate = computed(() => {
    const start = toIso(new Date(this.year, 0, 1));
    const end = toIso(this.now);
    const tx = this.txService.inRange(start, end);
    return Math.round(savingsRate(sumIncome(tx), sumExpenses(tx)));
  });

  protected toggleGroup(group: CategoryGroup): void {
    this.activeGroup.update((current) => (current === group ? null : group));
  }

  protected exportCsv(): void {
    const rows = this.rangeTransactions();
    const header = ['Data', 'Descrizione', 'Tipo', 'Classificazione', 'Importo'];
    const lines = rows.map((t: Transaction) =>
      [
        t.date,
        csvEscape(t.description),
        t.type === 'income' ? 'Entrata' : 'Uscita',
        CATEGORY_LABELS[t.category],
        t.amount.toFixed(2),
      ].join(';')
    );
    const csv = [header.join(';'), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ethos-finance-report-${this.range().start}_${this.range().end}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
}

function csvEscape(value: string): string {
  return value.includes(';') || value.includes('"') ? `"${value.replace(/"/g, '""')}"` : value;
}
