import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BudgetService } from '../../services/budget.service';
import { Budget } from '../../models/budget.model';

@Component({
  selector: 'app-budget-list',
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './budget-list.html',
  styleUrl: './budget-list.css',
})
export class BudgetList {
  readonly Math = Math;
  private readonly budgetService = inject(BudgetService);

  readonly budgets = this.budgetService.budgets;

  readonly categories = [
    'Groceries',
    'Utilities',
    'Household',
    'Transportation',
    'Healthcare',
    'Entertainment',
    'Other',
  ];

  readonly searchTerm = signal('');

  readonly currentMonth = new Date().toISOString().slice(0, 7);

  readonly filteredBudgets = computed(() => {
    const search = this.searchTerm().toLowerCase();

    return this.budgets().filter((budget) => budget.category.toLowerCase().includes(search));
  });

  readonly totalBudget = computed(() =>
    this.filteredBudgets().reduce((total, budget) => total + budget.limit, 0),
  );

  readonly totalSpent = computed(() =>
    this.filteredBudgets().reduce((total, budget) => total + budget.spent, 0),
  );

  readonly remainingBudget = computed(() => this.totalBudget() - this.totalSpent());

  readonly showForm = signal(false);
  readonly editingBudget = signal<Budget | null>(null);

  formData: Omit<Budget, 'id'> = this.emptyForm();

  private emptyForm(): Omit<Budget, 'id'> {
    return {
      category: 'Groceries',
      limit: 0,
      spent: 0,
      month: this.currentMonth,
      notes: '',
    };
  }

  getPercentage(budget: Budget): number {
    if (budget.limit <= 0) return 0;

    return Math.round((budget.spent / budget.limit) * 100);
  }

  getRemaining(budget: Budget): number {
    return budget.limit - budget.spent;
  }

  getStatus(budget: Budget): string {
    const percentage = this.getPercentage(budget);

    if (percentage > 100) return 'Exceeded';
    if (percentage >= 80) return 'Warning';

    return 'On Track';
  }

  openAddForm(): void {
    this.editingBudget.set(null);
    this.formData = this.emptyForm();
    this.showForm.set(true);
  }

  openEditForm(budget: Budget): void {
    this.editingBudget.set(budget);

    const { id, ...formData } = budget;

    this.formData = { ...formData };
    this.showForm.set(true);
  }

  saveBudget(): void {
    if (
      this.formData.limit <= 0 ||
      !Number.isFinite(this.formData.limit) ||
      this.formData.spent < 0 ||
      !Number.isFinite(this.formData.spent) ||
      !this.formData.month
    ) {
      return;
    }

    const editing = this.editingBudget();

    if (editing) {
      this.budgetService.updateBudget({
        ...this.formData,
        id: editing.id,
      });
    } else {
      this.budgetService.addBudget(this.formData);
    }

    this.closeForm();
  }

  deleteBudget(id: number): void {
    if (confirm('Are you sure you want to delete this budget?')) {
      this.budgetService.deleteBudget(id);
    }
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingBudget.set(null);
  }

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }
}
