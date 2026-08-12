import { Injectable } from '@angular/core';

/**
 * Astrazione minima sopra il meccanismo di persistenza. Per l'MVP usiamo
 * localStorage; in futuro è sufficiente sostituire questa classe (es. con
 * un adapter HTTP) senza toccare i servizi che la consumano.
 */
@Injectable({ providedIn: 'root' })
export class StorageService {
  read<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  write<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }
}
