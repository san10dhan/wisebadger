import { Injectable, signal } from '@angular/core';
import { Expense } from '../model/expense.model';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private readonly storageKey = 'wisebadger_expenses';

  private readonly initialExpenses: Expense[] = [
    {
      id: 1,
      title: 'Monthly Groceries',
      category: 'Groceries',
      amount: 4500,
      date: '2026-12-02',
      paymentMethod: 'UPI',
    },
    {
      id: 2,
      title: 'Electricity Bill',
      category: 'Utilities',
      amount: 1800,
      date: '2026-12-03',
      paymentMethod: 'UPI',
    },
    {
      id: 3,
      title: 'Household Supplies',
      category: 'Household',
      amount: 2200,
      date: '2026-12-04',
      paymentMethod: 'Cash',
    },
    {
      id: 4,
      title: 'Fuel',
      category: 'Transportation',
      amount: 1500,
      date: '2026-12-05',
      paymentMethod: 'Card',
    },
    {
      id: 5,
      title: 'Medical Expenses',
      category: 'Healthcare',
      amount: 900,
      date: '2026-12-06',
      paymentMethod: 'UPI',
    },
  ];

  readonly expenses = signal<Expense[]>(this.loadExpenses());

  private loadExpenses(): Expense[] {
    try {
      const stored = localStorage.getItem(this.storageKey);

      if (stored) {
        const parsed: unknown = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          return parsed as Expense[];
        }
      }
    } catch {
      console.warn('Unable to load saved expenses.');
    }

    return this.initialExpenses;
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.expenses()));
  }

  addExpense(expense: Omit<Expense, 'id'>): void {
    const newExpense: Expense = {
      ...expense,
      id: Date.now(),
    };

    this.expenses.update((items) => [newExpense, ...items]);
    this.save();
  }

  updateExpense(updatedExpense: Expense): void {
    this.expenses.update((items) =>
      items.map((item) => (item.id === updatedExpense.id ? updatedExpense : item)),
    );

    this.save();
  }

  deleteExpense(id: number): void {
    this.expenses.update((items) => items.filter((item) => item.id !== id));

    this.save();
  }
}
