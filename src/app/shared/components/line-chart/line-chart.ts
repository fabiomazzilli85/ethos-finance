import { Component, computed, input } from '@angular/core';

export interface LinePoint {
  label: string;
  value: number;
}

const VIEW_W = 100;
const VIEW_H = 40;
const PAD_Y = 4;

@Component({
  selector: 'app-line-chart',
  template: `
    <div class="flex-1 min-h-28 flex flex-col">
      <div class="relative flex-1">
        <svg class="absolute inset-0 w-full h-full" [attr.viewBox]="'0 0 ' + viewW + ' ' + viewH" preserveAspectRatio="none">
          <path [attr.d]="path()" fill="none" stroke="currentColor" stroke-width="1.5" class="text-secondary" />
          @for (p of screenPoints(); track $index) {
            <circle [attr.cx]="p.x" [attr.cy]="p.y" r="2" class="fill-secondary" />
          }
        </svg>
      </div>
      <div class="w-full flex justify-between text-label-sm text-on-surface-variant mt-xs">
        @for (p of points(); track p.label) {
          <span>{{ p.label }}</span>
        }
      </div>
    </div>
  `,
})
export class LineChart {
  readonly points = input.required<LinePoint[]>();
  protected readonly viewW = VIEW_W;
  protected readonly viewH = VIEW_H;

  protected readonly screenPoints = computed(() => {
    const pts = this.points();
    if (pts.length === 0) return [];
    const values = pts.map((p) => p.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const stepX = pts.length > 1 ? VIEW_W / (pts.length - 1) : 0;
    return pts.map((p, i) => ({
      x: i * stepX,
      y: VIEW_H - PAD_Y - ((p.value - min) / range) * (VIEW_H - PAD_Y * 2),
    }));
  });

  protected readonly path = computed(() => {
    const pts = this.screenPoints();
    if (pts.length === 0) return '';
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
  });
}
