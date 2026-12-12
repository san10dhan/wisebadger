import { Injectable, signal } from '@angular/core';
import { Budget } from '../models/budget.model';

@Injectable({
  providedIn: 'root',
})
export class BudgetService {
  private readonly storageKey = 'wisebadger_budgets';

  private readonly initialBudgets: Budget[] = [
    {
      id: 1,
      category: 'Groceries',
      limit: 10000,
      spent: 8500,
      month: '2026-12',
    },
    {
      id: 2,
      category: 'Utilities',
      limit: 6000,
      spent: 5200,
      month: '2026-12',
    },
    {
      id: 3,
      category: 'Household',
      limit: 5000,
      spent: 4880,
      month: '2026-12',
    },
    {
      id: 4,
      category: 'Transportation',
      limit: 4000,
      spent: 3000,
      month: '2026-12',
    },
    {
      id: 5,
      category: 'Healthcare',
      limit: 3000,
      spent: 1200,
      month: '2026-12',
    },
  ];

  readonly budgets = signal<Budget[]>(this.loadBudgets());

  private loadBudgets(): Budget[] {
    try {
      const stored = localStorage.getItem(this.storageKey);

      if (stored) {
        const parsed: unknown = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          return parsed as Budget[];
        }
      }
    } catch {
      console.warn('Unable to load budgets.');
    }

    return this.initialBudgets;
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.budgets()));
  }

  addBudget(budget: Omit<Budget, 'id'>): void {
    this.budgets.update((items) => [...items, { ...budget, id: Date.now() }]);

    this.save();
  }

  updateBudget(updated: Budget): void {
    this.budgets.update((items) => items.map((item) => (item.id === updated.id ? updated : item)));

    this.save();
  }

  deleteBudget(id: number): void {
    this.budgets.update((items) => items.filter((item) => item.id !== id));

    this.save();
  }
}
