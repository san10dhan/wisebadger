import { Injectable, signal } from '@angular/core';
import { Income } from '../models/income.model';

@Injectable({
  providedIn: 'root',
})
export class IncomeService {
  private readonly storageKey = 'wisebadger_income';

  private readonly initialIncome: Income[] = [
    {
      id: 1,
      title: 'Monthly Salary',
      source: 'Salary',
      amount: 55000,
      date: '2026-12-01',
      paymentMethod: 'Bank Transfer',
    },
    {
      id: 2,
      title: 'Freelance Project',
      source: 'Freelance',
      amount: 8000,
      date: '2026-12-03',
      paymentMethod: 'UPI',
    },
    {
      id: 3,
      title: 'Rental Income',
      source: 'Rental',
      amount: 12000,
      date: '2026-12-05',
      paymentMethod: 'Bank Transfer',
    },
  ];

  readonly incomes = signal<Income[]>(this.loadIncome());

  private loadIncome(): Income[] {
    try {
      const stored = localStorage.getItem(this.storageKey);

      if (stored) {
        const parsed: unknown = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          return parsed as Income[];
        }
      }
    } catch {
      console.warn('Unable to load income records.');
    }

    return this.initialIncome;
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.incomes()));
  }

  addIncome(income: Omit<Income, 'id'>): void {
    this.incomes.update((items) => [{ ...income, id: Date.now() }, ...items]);

    this.save();
  }

  updateIncome(updated: Income): void {
    this.incomes.update((items) => items.map((item) => (item.id === updated.id ? updated : item)));

    this.save();
  }

  deleteIncome(id: number): void {
    this.incomes.update((items) => items.filter((item) => item.id !== id));

    this.save();
  }
}
