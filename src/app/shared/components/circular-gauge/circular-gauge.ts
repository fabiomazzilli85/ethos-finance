import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-circular-gauge',
  template: `
    <svg viewBox="0 0 36 36" class="block mx-auto w-48 h-48">
      <path
        class="fill-none stroke-surface-container-low"
        stroke-width="2.8"
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
      />
      <path
        class="fill-none transition-[stroke-dasharray] duration-700 ease-out"
        [class]="onTrack() ? 'stroke-secondary' : 'stroke-on-tertiary-container'"
        stroke-width="2.8"
        stroke-linecap="round"
        [attr.stroke-dasharray]="dashArray()"
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
      />
      <text x="18" y="20.35" text-anchor="middle" class="fill-primary font-sans font-semibold" style="font-size: 8px">
        {{ percent() }}%
      </text>
    </svg>
  `,
})
export class CircularGauge {
  readonly percent = input.required<number>();
  readonly onTrack = input(true);
  protected readonly dashArray = computed(() => `${Math.max(0, Math.min(100, this.percent()))}, 100`);
}
