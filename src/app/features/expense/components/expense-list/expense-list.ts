import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../model/expense.model';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  private readonly expenseService = inject(ExpenseService);

  readonly expenses = this.expenseService.expenses;

  readonly searchTerm = signal('');
  readonly selectedCategory = signal('All');

  readonly categories = [
    'All',
    'Groceries',
    'Utilities',
    'Household',
    'Transportation',
    'Healthcare',
    'Entertainment',
    'Other',
  ];

  readonly filteredExpenses = computed(() => {
    const search = this.searchTerm().toLowerCase();
    const category = this.selectedCategory();

    return this.expenses().filter((expense) => {
      const matchesSearch = expense.title.toLowerCase().includes(search);

      const matchesCategory = category === 'All' || expense.category === category;

      return matchesSearch && matchesCategory;
    });
  });

  readonly totalExpenses = computed(() =>
    this.filteredExpenses().reduce((total, expense) => total + expense.amount, 0),
  );

  readonly expenseCount = computed(() => this.filteredExpenses().length);

  readonly showForm = signal(false);
  readonly editingExpense = signal<Expense | null>(null);

  formData: Omit<Expense, 'id'> = this.emptyForm();

  readonly paymentMethods = ['Cash', 'UPI', 'Card', 'Bank Transfer'];

  private emptyForm(): Omit<Expense, 'id'> {
    return {
      title: '',
      category: 'Groceries',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'UPI',
      notes: '',
    };
  }

  openAddForm(): void {
    this.editingExpense.set(null);
    this.formData = this.emptyForm();
    this.showForm.set(true);
  }

  openEditForm(expense: Expense): void {
    this.editingExpense.set(expense);

    const { id, ...formData } = expense;

    this.formData = { ...formData };
    this.showForm.set(true);
  }

  saveExpense(): void {
    if (
      !this.formData.title.trim() ||
      this.formData.amount <= 0 ||
      !Number.isFinite(this.formData.amount) ||
      !this.formData.date
    ) {
      return;
    }

    const editing = this.editingExpense();

    if (editing) {
      this.expenseService.updateExpense({
        ...this.formData,
        id: editing.id,
      });
    } else {
      this.expenseService.addExpense(this.formData);
    }

    this.closeForm();
  }

  deleteExpense(id: number): void {
    if (confirm('Are you sure you want to delete this expense?')) {
      this.expenseService.deleteExpense(id);
    }
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingExpense.set(null);
  }

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  updateCategory(value: string): void {
    this.selectedCategory.set(value);
  }
}
