import { Component, computed, input } from '@angular/core';
import { CATEGORY_LABELS, TransactionCategory } from '../../../core/models/transaction.model';

@Component({
  selector: 'app-category-badge',
  template: `
    <span
      class="inline-flex items-center px-xs py-0.5 border border-outline-variant rounded-sm text-label-sm text-on-surface-variant whitespace-nowrap"
    >
      {{ label() }}
    </span>
  `,
})
export class CategoryBadge {
  readonly category = input.required<TransactionCategory>();
  protected readonly label = computed(() => CATEGORY_LABELS[this.category()]);
}
