import { Component, computed, input } from '@angular/core';
import { CategoryGroup } from '../../../core/models/category.model';

export interface StackedBarDatum {
  label: string;
  fixed: number;
  variable: number;
  cash: number;
}

function formatCompact(n: number): string {
  if (n >= 1000) {
    const k = n / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `${Math.round(n)}`;
}

@Component({
  selector: 'app-stacked-bar-chart',
  template: `
    <div class="relative h-72">
      <!-- Y-axis -->
      <div class="absolute left-0 top-0 h-full w-10 flex flex-col justify-between text-right pr-sm text-data-tabular text-on-surface-variant">
        @for (label of yLabels(); track label) {
          <span>{{ label }}</span>
        }
      </div>
      <!-- Bars -->
      <div class="ml-12 h-full flex items-end justify-between gap-sm border-l border-b border-surface-container pl-md pb-px">
        @for (item of data(); track item.label) {
          <div class="flex-1 h-full flex flex-col justify-end items-center group">
            <div class="w-full max-w-10 flex flex-col justify-end" [style.height.%]="totalHeightPct(item)">
              <div
                class="w-full bg-chart-cash transition-opacity"
                [class.opacity-25]="isDimmed('cash')"
                [style.height.%]="segmentPct(item, 'cash')"
              ></div>
              <div
                class="w-full bg-chart-variable border-t-2 border-surface-container-lowest transition-opacity"
                [class.opacity-25]="isDimmed('variable')"
                [style.height.%]="segmentPct(item, 'variable')"
              ></div>
              <div
                class="w-full bg-chart-fixed border-t-2 border-surface-container-lowest transition-opacity"
                [class.opacity-25]="isDimmed('fixed')"
                [style.height.%]="segmentPct(item, 'fixed')"
              ></div>
            </div>
            <span class="text-label-sm text-on-surface-variant mt-sm block">{{ item.label }}</span>
          </div>
        }
      </div>
    </div>
  `,
})
export class StackedBarChart {
  readonly data = input.required<StackedBarDatum[]>();
  readonly activeGroup = input<CategoryGroup | null>(null);

  protected readonly maxTotal = computed(() => {
    const totals = this.data().map((d) => d.fixed + d.variable + d.cash);
    const max = Math.max(1, ...totals);
    // arrotonda per eccesso al multiplo di 5 più vicino (in migliaia se grande)
    const step = max > 5000 ? 5000 : max > 500 ? 500 : 50;
    return Math.ceil(max / step) * step;
  });

  protected readonly yLabels = computed(() => {
    const max = this.maxTotal();
    return [max, (max * 2) / 3, max / 3, 0].map(formatCompact);
  });

  protected isDimmed(group: CategoryGroup): boolean {
    const active = this.activeGroup();
    return active !== null && active !== group;
  }

  protected totalHeightPct(item: StackedBarDatum): number {
    return ((item.fixed + item.variable + item.cash) / this.maxTotal()) * 100;
  }

  protected segmentPct(item: StackedBarDatum, key: 'fixed' | 'variable' | 'cash'): number {
    const total = item.fixed + item.variable + item.cash;
    if (total === 0) return 0;
    return (item[key] / total) * 100;
  }
}
