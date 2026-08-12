import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
        title: 'Dashboard · Ethos Finance',
        data: {
          description: 'Panoramica delle tue finanze personali: saldo, entrate, uscite e andamento recente.',
        },
      },
      {
        path: 'transazioni',
        loadComponent: () => import('./features/ledger/ledger').then((m) => m.Ledger),
        title: 'Transazioni · Ethos Finance',
        data: {
          description: 'Registra e consulta tutte le tue transazioni, filtrate per data, categoria e importo.',
        },
      },
      {
        path: 'categorie',
        loadComponent: () => import('./features/categories/categories').then((m) => m.Categories),
        title: 'Categorie · Ethos Finance',
        data: {
          description: 'Organizza le categorie di entrata e uscita per tenere sotto controllo il tuo budget.',
        },
      },
      {
        path: 'report',
        loadComponent: () => import('./features/reports/reports').then((m) => m.Reports),
        title: 'Report e Analisi · Ethos Finance',
        data: {
          description: 'Analizza le tue finanze con report e grafici su entrate, uscite e obiettivi di risparmio.',
        },
      },
      { path: '**', redirectTo: 'dashboard' },
    ],
  },
];
