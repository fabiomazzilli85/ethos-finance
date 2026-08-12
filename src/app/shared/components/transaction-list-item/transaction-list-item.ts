import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { CATEGORY_ICONS, Transaction } from '../../../core/models/transaction.model';
import { CategoryBadge } from '../category-badge/category-badge';

@Component({
  selector: 'app-transaction-list-item',
  imports: [CurrencyPipe, DatePipe, CategoryBadge],
  template: `
    <li
      class="px-md py-sm hover:bg-surface-container-low transition-colors min-h-16 flex items-center justify-between gap-md"
    >
      <div class="flex items-center space-x-md min-w-0">
        <div
          class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center shrink-0"
          [class]="transaction().type === 'income' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-on-surface-variant'"
        >
          <span class="material-symbols-outlined text-[20px]">{{ icon() }}</span>
        </div>
        <div class="min-w-0">
          <div class="text-body-md text-on-surface truncate">{{ transaction().description }}</div>
          <div class="text-label-sm text-on-surface-variant flex items-center space-x-sm mt-xs">
            <app-category-badge [category]="transaction().category" />
            <span class="whitespace-nowrap">{{ transaction().date | date: 'd MMM y' }}</span>
          </div>
        </div>
      </div>
      <div
        class="text-data-tabular font-medium shrink-0"
        [class]="transaction().type === 'income' ? 'text-secondary' : 'text-on-surface'"
      >
        {{ transaction().type === 'income' ? '+' : '-' }}{{ transaction().amount | currency: 'EUR' }}
      </div>
    </li>
  `,
})
export class TransactionListItem {
  readonly transaction = input.required<Transaction>();
  protected readonly icon = computed(() => CATEGORY_ICONS[this.transaction().category]);
}
