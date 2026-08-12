import { Injectable, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'ethos-finance.savings-target';
const DEFAULT_TARGET = 50;

@Injectable({ providedIn: 'root' })
export class SavingsTargetService {
  private readonly storage = inject(StorageService);

  readonly target = signal<number>(this.storage.read(STORAGE_KEY, DEFAULT_TARGET));

  setTarget(value: number): void {
    const clamped = Math.min(100, Math.max(0, Math.round(value)));
    this.target.set(clamped);
    this.storage.write(STORAGE_KEY, clamped);
  }
}
