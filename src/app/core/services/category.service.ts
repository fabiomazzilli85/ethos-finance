import { Injectable, computed, inject, signal } from '@angular/core';
import { Category, CategoryGroup } from '../models/category.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'ethos-finance.categories';

function seedCategories(): Category[] {
  const raw: Array<Omit<Category, 'id'>> = [
    { group: 'fixed', name: 'Casa e Affitto' },
    { group: 'fixed', name: 'Premi Assicurativi' },
    { group: 'fixed', name: 'Rimborso Debiti' },
    { group: 'variable', name: 'Viaggi e Trasporti' },
    { group: 'variable', name: 'Servizi Professionali' },
    { group: 'cash', name: 'Conti Correnti' },
    { group: 'cash', name: 'Riserve a Breve Termine' },
  ];
  return raw.map((c, i) => ({ ...c, id: `c${i + 1}` }));
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly storage = inject(StorageService);

  private readonly categoriesSignal = signal<Category[]>(
    this.storage.read(STORAGE_KEY, seedCategories())
  );

  readonly categories = computed(() => this.categoriesSignal());

  byGroup(group: CategoryGroup): Category[] {
    return this.categoriesSignal().filter((c) => c.group === group);
  }

  add(group: CategoryGroup, name: string): void {
    const id = `c${Date.now()}`;
    this.categoriesSignal.update((list) => [...list, { id, group, name }]);
    this.persist();
  }

  remove(id: string): void {
    this.categoriesSignal.update((list) => list.filter((c) => c.id !== id));
    this.persist();
  }

  rename(id: string, name: string): void {
    this.categoriesSignal.update((list) => list.map((c) => (c.id === id ? { ...c, name } : c)));
    this.persist();
  }

  private persist(): void {
    this.storage.write(STORAGE_KEY, this.categoriesSignal());
  }
}
