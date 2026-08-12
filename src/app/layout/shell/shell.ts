import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BrandMark } from '../brand-mark/brand-mark';
import { NAV_ITEMS } from '../nav-items';
import { UiStateService } from '../../core/services/ui-state.service';
import { AddTransactionModal } from '../../shared/components/add-transaction-modal/add-transaction-modal';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, BrandMark, AddTransactionModal],
  templateUrl: './shell.html',
})
export class Shell {
  protected readonly navItems = NAV_ITEMS;
  protected readonly ui = inject(UiStateService);
}
