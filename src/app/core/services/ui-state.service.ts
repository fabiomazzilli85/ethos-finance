import { Injectable, signal } from '@angular/core';

/** Stato UI condiviso, es. visibilità della modale "Aggiungi Transazione" richiamabile dalla sidebar o dal Ledger. */
@Injectable({ providedIn: 'root' })
export class UiStateService {
  readonly isAddTransactionOpen = signal(false);

  openAddTransaction(): void {
    this.isAddTransactionOpen.set(true);
  }

  closeAddTransaction(): void {
    this.isAddTransactionOpen.set(false);
  }
}
