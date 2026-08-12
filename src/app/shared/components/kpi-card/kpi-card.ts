import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  imports: [CurrencyPipe],
  template: `
    <div
      class="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg flex-1 flex flex-col justify-center relative overflow-hidden group"
    >
      <div class="absolute -right-6 -top-6 text-surface-container group-hover:text-surface-container-high transition-colors z-0">
        <span class="material-symbols-outlined text-[120px]">{{ icon() }}</span>
      </div>
      <div class="relative z-10">
        <h4 class="text-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">{{ label() }}</h4>
        <div class="text-headline-lg-mobile text-on-surface font-semibold">{{ value() | currency: 'EUR' }}</div>
        @if (deltaLabel(); as delta) {
          <div class="text-body-md text-on-surface-variant mt-sm flex items-center">
            <span
              class="material-symbols-outlined text-[16px] mr-xs"
              [class]="deltaGood() ? 'text-secondary' : 'text-on-tertiary-container'"
            >
              {{ deltaUp() ? 'arrow_upward' : 'arrow_downward' }}
            </span>
            {{ delta }}
          </div>
        }
      </div>
    </div>
  `,
})
export class KpiCard {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly icon = input('account_balance_wallet');
  readonly deltaLabel = input<string | null>(null);
  /** direzione della freccia: true = valore in aumento */
  readonly deltaUp = input(true);
  /** semantica del colore: true = buona notizia (verde) */
  readonly deltaGood = input(true);
}
