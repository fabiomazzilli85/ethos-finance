import { Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  template: `
    <div
      class="flex items-center justify-center bg-primary rounded-lg shrink-0"
      [style.width.px]="size()"
      [style.height.px]="size()"
    >
      <svg viewBox="0 0 24 24" fill="none" [style.width.px]="size() * 0.55" [style.height.px]="size() * 0.55">
        <rect x="3" y="13" width="4" height="8" rx="0.5" fill="#c7ebd7" />
        <rect x="10" y="8" width="4" height="13" rx="0.5" fill="#ffffff" />
        <rect x="17" y="3" width="4" height="18" rx="0.5" fill="#838486" />
      </svg>
    </div>
  `,
})
export class BrandMark {
  readonly size = input(40);
}
