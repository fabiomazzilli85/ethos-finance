import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TransactionService } from '../../core/services/transaction.service';
import { SavingsTargetService } from '../../core/services/savings-target.service';
import { CircularGauge } from '../../shared/components/circular-gauge/circular-gauge';
import { KpiCard } from '../../shared/components/kpi-card/kpi-card';
import { TransactionListItem } from '../../shared/components/transaction-list-item/transaction-list-item';
import { addMonths, monthRange, percentChange, savingsRate, sumExpenses, sumIncome } from '../../core/utils/finance';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CircularGauge, KpiCard, TransactionListItem],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly txService = inject(TransactionService);
  protected readonly targetService = inject(SavingsTargetService);

  private readonly now = new Date();
  private readonly currentRange = monthRange(this.now);
  private readonly previousRange = monthRange(addMonths(this.now, -1));

  private readonly currentTx = computed(() =>
    this.txService.inRange(this.currentRange.start, this.currentRange.end)
  );
  private readonly previousTx = computed(() =>
    this.txService.inRange(this.previousRange.start, this.previousRange.end)
  );

  protected readonly currentIncome = computed(() => sumIncome(this.currentTx()));
  protected readonly currentExpenses = computed(() => sumExpenses(this.currentTx()));
  private readonly previousIncome = computed(() => sumIncome(this.previousTx()));
  private readonly previousExpenses = computed(() => sumExpenses(this.previousTx()));

  private readonly incomeDelta = computed(() => percentChange(this.currentIncome(), this.previousIncome()));
  private readonly expensesDelta = computed(() => percentChange(this.currentExpenses(), this.previousExpenses()));

  protected readonly incomeDeltaLabel = computed(() => this.formatDelta(this.incomeDelta()));
  protected readonly expensesDeltaLabel = computed(() => this.formatDelta(this.expensesDelta()));
  protected readonly incomeDeltaUp = computed(() => (this.incomeDelta() ?? 0) >= 0);
  protected readonly expensesDeltaUp = computed(() => (this.expensesDelta() ?? 0) >= 0);
  protected readonly expensesDeltaGood = computed(() => (this.expensesDelta() ?? 0) <= 0);

  protected readonly rate = computed(() => Math.round(savingsRate(this.currentIncome(), this.currentExpenses())));
  protected readonly onTrack = computed(() => this.rate() >= this.targetService.target());

  protected readonly recentTransactions = computed(() => this.txService.transactions().slice(0, 3));

  protected readonly editingTarget = signal(false);

  protected saveTarget(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    if (!Number.isNaN(value)) {
      this.targetService.setTarget(value);
    }
    this.editingTarget.set(false);
  }

  private formatDelta(delta: number | null): string | null {
    if (delta === null) return null;
    const rounded = Math.round(delta);
    const sign = rounded >= 0 ? '+' : '';
    return `${sign}${rounded}% rispetto al mese scorso`;
  }
}
