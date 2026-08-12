import { Injectable, computed, inject, signal } from '@angular/core';
import { Transaction } from '../models/transaction.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'ethos-finance.transactions';

function seedTransactions(): Transaction[] {
  const raw: Array<Omit<Transaction, 'id'>> = [
    { date: '2026-02-01', description: 'Stipendio Febbraio', amount: 3200, type: 'income', category: 'entrate' },
    { date: '2026-02-02', description: 'Affitto Febbraio', amount: 1200, type: 'expense', category: 'spese_fisse' },
    { date: '2026-02-04', description: 'Assicurazione Auto', amount: 340, type: 'expense', category: 'spese_fisse' },
    { date: '2026-02-08', description: 'Spesa Esselunga', amount: 210.5, type: 'expense', category: 'spese_variabili' },
    { date: '2026-02-15', description: 'Abbonamento Palestra', amount: 45, type: 'expense', category: 'spese_variabili' },
    { date: '2026-02-20', description: 'Prelievo Bancomat', amount: 150, type: 'expense', category: 'prelievo' },

    { date: '2026-03-01', description: 'Stipendio Marzo', amount: 3200, type: 'income', category: 'entrate' },
    { date: '2026-03-03', description: 'Rimborso Spese Trasferta', amount: 450, type: 'income', category: 'entrate' },
    { date: '2026-03-02', description: 'Affitto Marzo', amount: 1200, type: 'expense', category: 'spese_fisse' },
    { date: '2026-03-10', description: 'Bolletta Luce e Gas', amount: 180.3, type: 'expense', category: 'spese_fisse' },
    { date: '2026-03-14', description: 'Cena Ristorante Da Mario', amount: 68.9, type: 'expense', category: 'spese_variabili' },
    { date: '2026-03-18', description: 'Abbonamento Mensile ATM', amount: 39, type: 'expense', category: 'spese_variabili' },
    { date: '2026-03-22', description: 'Prelievo Contanti', amount: 100, type: 'expense', category: 'prelievo' },

    { date: '2026-04-01', description: 'Stipendio Aprile', amount: 3200, type: 'income', category: 'entrate' },
    { date: '2026-04-02', description: 'Affitto Aprile', amount: 1200, type: 'expense', category: 'spese_fisse' },
    { date: '2026-04-06', description: 'Assicurazione Casa', amount: 90, type: 'expense', category: 'spese_fisse' },
    { date: '2026-04-11', description: 'Spesa Carrefour', amount: 245.1, type: 'expense', category: 'spese_variabili' },
    { date: '2026-04-19', description: 'Weekend a Firenze', amount: 320, type: 'expense', category: 'spese_variabili' },
    { date: '2026-04-25', description: 'Prelievo Bancomat', amount: 200, type: 'expense', category: 'prelievo' },

    { date: '2026-05-01', description: 'Stipendio Maggio', amount: 3200, type: 'income', category: 'entrate' },
    { date: '2026-05-05', description: 'Bonus Performance Q1', amount: 600, type: 'income', category: 'entrate' },
    { date: '2026-05-02', description: 'Affitto Maggio', amount: 1200, type: 'expense', category: 'spese_fisse' },
    { date: '2026-05-07', description: 'Netflix e Spotify', amount: 25.97, type: 'expense', category: 'spese_fisse' },
    { date: '2026-05-13', description: 'Spesa Esselunga', amount: 198.4, type: 'expense', category: 'spese_variabili' },
    { date: '2026-05-23', description: 'Cena di Compleanno', amount: 95.5, type: 'expense', category: 'spese_variabili' },
    { date: '2026-05-27', description: 'Prelievo Contanti', amount: 150, type: 'expense', category: 'prelievo' },

    { date: '2026-06-01', description: 'Stipendio Giugno', amount: 3200, type: 'income', category: 'entrate' },
    { date: '2026-06-02', description: 'Affitto Giugno', amount: 1200, type: 'expense', category: 'spese_fisse' },
    { date: '2026-06-09', description: 'Bolletta Luce e Gas', amount: 165.2, type: 'expense', category: 'spese_fisse' },
    { date: '2026-06-16', description: 'Rifornimento Benzina', amount: 80, type: 'expense', category: 'spese_variabili' },
    { date: '2026-06-21', description: 'Corso Online Professionale', amount: 120, type: 'expense', category: 'spese_variabili' },
    { date: '2026-06-28', description: 'Prelievo Bancomat', amount: 100, type: 'expense', category: 'prelievo' },

    { date: '2026-07-01', description: 'Stipendio Luglio', amount: 3200, type: 'income', category: 'entrate' },
    { date: '2026-07-04', description: 'Dividendi Investimenti', amount: 180, type: 'income', category: 'entrate' },
    { date: '2026-07-02', description: 'Affitto Luglio', amount: 1200, type: 'expense', category: 'spese_fisse' },
    { date: '2026-07-08', description: 'Manutenzione Auto', amount: 210, type: 'expense', category: 'spese_fisse' },
    { date: '2026-07-15', description: 'Spesa Carrefour', amount: 220.75, type: 'expense', category: 'spese_variabili' },
    { date: '2026-07-26', description: 'Weekend al Mare', amount: 275, type: 'expense', category: 'spese_variabili' },
    { date: '2026-07-29', description: 'Prelievo Contanti', amount: 200, type: 'expense', category: 'prelievo' },

    { date: '2026-08-01', description: 'Stipendio Agosto', amount: 3200, type: 'income', category: 'entrate' },
    { date: '2026-08-02', description: 'Affitto Agosto', amount: 1200, type: 'expense', category: 'spese_fisse' },
    { date: '2026-08-05', description: 'Spesa Esselunga', amount: 132.4, type: 'expense', category: 'spese_variabili' },
    { date: '2026-08-07', description: 'Prelievo Bancomat', amount: 100, type: 'expense', category: 'prelievo' },
    { date: '2026-08-08', description: 'Rimborso Nota Spese', amount: 220, type: 'income', category: 'entrate' },
  ];

  return raw.map((t, i) => ({ ...t, id: `t${i + 1}` }));
}

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private readonly storage = inject(StorageService);

  private readonly transactionsSignal = signal<Transaction[]>(
    this.storage.read(STORAGE_KEY, seedTransactions())
  );

  readonly transactions = computed(() =>
    [...this.transactionsSignal()].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  );

  add(transaction: Omit<Transaction, 'id'>): void {
    const id = `t${Date.now()}`;
    this.transactionsSignal.update((list) => [...list, { ...transaction, id }]);
    this.persist();
  }

  remove(id: string): void {
    this.transactionsSignal.update((list) => list.filter((t) => t.id !== id));
    this.persist();
  }

  private persist(): void {
    this.storage.write(STORAGE_KEY, this.transactionsSignal());
  }

  /** Transazioni con data compresa nell'intervallo [start, end] (ISO, inclusivo). */
  inRange(start: string, end: string): Transaction[] {
    return this.transactions().filter((t) => t.date >= start && t.date <= end);
  }
}
