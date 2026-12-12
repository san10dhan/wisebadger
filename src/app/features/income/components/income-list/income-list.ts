import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IncomeService } from '../../services/income.service';
import { Income } from '../../models/income.model';

@Component({
  selector: 'app-income-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule],
  templateUrl: './income-list.html',
  styleUrl: './income-list.css',
})
export class IncomeList {
  private readonly incomeService = inject(IncomeService);

  readonly incomes = this.incomeService.incomes;

  readonly searchTerm = signal('');
  readonly selectedSource = signal('All');

  readonly sources = ['All', 'Salary', 'Business', 'Freelance', 'Investment', 'Rental', 'Other'];

  readonly filteredIncomes = computed(() => {
    const search = this.searchTerm().toLowerCase();
    const source = this.selectedSource();

    return this.incomes().filter((income) => {
      const matchesSearch = income.title.toLowerCase().includes(search);

      const matchesSource = source === 'All' || income.source === source;

      return matchesSearch && matchesSource;
    });
  });

  readonly totalIncome = computed(() =>
    this.filteredIncomes().reduce((total, income) => total + income.amount, 0),
  );

  readonly incomeCount = computed(() => this.filteredIncomes().length);

  readonly showForm = signal(false);
  readonly editingIncome = signal<Income | null>(null);

  readonly paymentMethods = ['Cash', 'UPI', 'Card', 'Bank Transfer'];

  formData: Omit<Income, 'id'> = this.emptyForm();

  private emptyForm(): Omit<Income, 'id'> {
    return {
      title: '',
      source: 'Salary',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'Bank Transfer',
      notes: '',
    };
  }

  openAddForm(): void {
    this.editingIncome.set(null);
    this.formData = this.emptyForm();
    this.showForm.set(true);
  }

  openEditForm(income: Income): void {
    this.editingIncome.set(income);

    const { id, ...formData } = income;

    this.formData = { ...formData };
    this.showForm.set(true);
  }

  saveIncome(): void {
    if (
      !this.formData.title.trim() ||
      this.formData.amount <= 0 ||
      !Number.isFinite(this.formData.amount) ||
      !this.formData.date
    ) {
      return;
    }

    const editing = this.editingIncome();

    if (editing) {
      this.incomeService.updateIncome({
        ...this.formData,
        id: editing.id,
      });
    } else {
      this.incomeService.addIncome(this.formData);
    }

    this.closeForm();
  }

  deleteIncome(id: number): void {
    if (confirm('Are you sure you want to delete this income?')) {
      this.incomeService.deleteIncome(id);
    }
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingIncome.set(null);
  }

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  updateSource(value: string): void {
    this.selectedSource.set(value);
  }
}
