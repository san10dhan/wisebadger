import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';

import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface Expense {
  id: number;
  title: string;
  category: string;
  amount: number;
  date: string;
}

interface Bill {
  id: number;
  title: string;
  category: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './expenses.html',
  styleUrl: './expenses.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Expenses {
  expenseForm: FormGroup;
  billForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.expenseForm = this.fb.group({
      title: ['', Validators.required],
      category: ['Grocery', Validators.required],
      amount: [null as number | null, [Validators.required, Validators.min(1)]],
      date: [new Date().toISOString().slice(0, 10), Validators.required],
    });

    this.billForm = this.fb.group({
      title: ['', Validators.required],
      category: ['Electricity', Validators.required],
      amount: [null as number | null, [Validators.required, Validators.min(1)]],
      dueDate: ['', Validators.required],
    });
  }

  expenses = signal<Expense[]>([
    { id: 1, title: 'Monthly Grocery', category: 'Grocery', amount: 4500, date: '2026-12-02' },
    { id: 2, title: 'House Rent', category: 'Rent', amount: 10000, date: '2026-12-03' },
    { id: 3, title: 'Fuel Expenses', category: 'Transport', amount: 2500, date: '2026-12-05' },
    { id: 4, title: 'Shopping', category: 'Shopping', amount: 1800, date: '2026-12-08' },
  ]);

  bills = signal<Bill[]>([
    {
      id: 1,
      title: 'Electricity Bill',
      category: 'Electricity',
      amount: 1850,
      dueDate: '2026-12-15',
      status: 'Pending',
    },
    {
      id: 2,
      title: 'Water Bill',
      category: 'Water',
      amount: 450,
      dueDate: '2026-12-18',
      status: 'Pending',
    },
    {
      id: 3,
      title: 'Internet Bill',
      category: 'Internet',
      amount: 999,
      dueDate: '2026-12-05',
      status: 'Paid',
    },
    {
      id: 4,
      title: 'Gas Bill',
      category: 'Gas',
      amount: 1100,
      dueDate: '2026-12-10',
      status: 'Overdue',
    },
  ]);

  totalExpenses = computed(() => this.expenses().reduce((total, item) => total + item.amount, 0));

  totalBills = computed(() => this.bills().reduce((total, bill) => total + bill.amount, 0));

  pendingBills = computed(() =>
    this.bills()
      .filter((bill) => bill.status !== 'Paid')
      .reduce((total, bill) => total + bill.amount, 0),
  );

  paidBills = computed(() =>
    this.bills()
      .filter((bill) => bill.status === 'Paid')
      .reduce((total, bill) => total + bill.amount, 0),
  );

  addExpense(): void {
    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      return;
    }

    const value = this.expenseForm.getRawValue();

    this.expenses.update((items) => [
      {
        id: Date.now(),
        title: value.title!,
        category: value.category!,
        amount: Number(value.amount),
        date: value.date!,
      },
      ...items,
    ]);

    this.expenseForm.reset({
      title: '',
      category: 'Grocery',
      amount: null,
      date: new Date().toISOString().slice(0, 10),
    });
  }

  addBill(): void {
    if (this.billForm.invalid) {
      this.billForm.markAllAsTouched();
      return;
    }

    const value = this.billForm.getRawValue();

    this.bills.update((items) => [
      {
        id: Date.now(),
        title: value.title!,
        category: value.category!,
        amount: Number(value.amount),
        dueDate: value.dueDate!,
        status: 'Pending',
      },
      ...items,
    ]);

    this.billForm.reset({
      title: '',
      category: 'Electricity',
      amount: null,
      dueDate: '',
    });
  }

  markAsPaid(id: number): void {
    this.bills.update((items) =>
      items.map((bill) => (bill.id === id ? { ...bill, status: 'Paid' } : bill)),
    );
  }

  deleteExpense(id: number): void {
    this.expenses.update((items) => items.filter((item) => item.id !== id));
  }
}
