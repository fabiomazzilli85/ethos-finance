import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CATEGORY_LABELS, Transaction, TransactionCategory } from '../../core/models/transaction.model';
import { TransactionService } from '../../core/services/transaction.service';
import { UiStateService } from '../../core/services/ui-state.service';
import { CategoryBadge } from '../../shared/components/category-badge/category-badge';
import { monthRange, sumExpenses, sumIncome } from '../../core/utils/finance';

const PAGE_SIZE = 8;

@Component({
  selector: 'app-ledger',
  imports: [CurrencyPipe, DatePipe, FormsModule, CategoryBadge],
  templateUrl: './ledger.html',
})
export class Ledger {
  private readonly txService = inject(TransactionService);
  protected readonly ui = inject(UiStateService);

  protected readonly categoryLabels = CATEGORY_LABELS;
  protected readonly categoryOptions: Array<{ value: TransactionCategory | 'all'; label: string }> = [
    { value: 'all', label: 'Tutte le classificazioni' },
    { value: 'entrate', label: 'Entrate' },
    { value: 'spese_fisse', label: 'Spese Fisse' },
    { value: 'spese_variabili', label: 'Spese Variabili' },
    { value: 'prelievo', label: 'Prelievo e Piccole Spese - Contanti' },
  ];

  protected readonly searchTerm = signal('');
  protected readonly categoryFilter = signal<TransactionCategory | 'all'>('all');
  protected readonly currentPage = signal(1);

  private readonly now = new Date();
  private readonly currentRange = monthRange(this.now);
  private readonly currentTx = computed(() =>
    this.txService.inRange(this.currentRange.start, this.currentRange.end)
  );
  protected readonly inflowsMtd = computed(() => sumIncome(this.currentTx()));
  protected readonly outflowsMtd = computed(() => sumExpenses(this.currentTx()));
  protected readonly netPosition = computed(() => this.inflowsMtd() - this.outflowsMtd());

  protected readonly filtered = computed<Transaction[]>(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const category = this.categoryFilter();
    return this.txService.transactions().filter((t) => {
      const matchesTerm = !term || t.description.toLowerCase().includes(term);
      const matchesCategory = category === 'all' || t.category === category;
      return matchesTerm && matchesCategory;
    });
  });

  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / PAGE_SIZE)));

  protected readonly pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  protected readonly pagedTransactions = computed(() => {
    const page = Math.min(this.currentPage(), this.totalPages());
    const startIndex = (page - 1) * PAGE_SIZE;
    return this.filtered().slice(startIndex, startIndex + PAGE_SIZE);
  });

  protected readonly rangeLabel = computed(() => {
    const total = this.filtered().length;
    if (total === 0) return 'Nessuna transazione trovata';
    const page = Math.min(this.currentPage(), this.totalPages());
    const start = (page - 1) * PAGE_SIZE + 1;
    const end = Math.min(page * PAGE_SIZE, total);
    return `Da ${start} a ${end} di ${total} transazioni`;
  });

  protected onSearchChange(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  protected onCategoryFilterChange(value: TransactionCategory | 'all'): void {
    this.categoryFilter.set(value);
    this.currentPage.set(1);
  }

  protected goToPage(page: number): void {
    this.currentPage.set(Math.min(Math.max(1, page), this.totalPages()));
  }

  protected remove(id: string): void {
    this.txService.remove(id);
  }
}
