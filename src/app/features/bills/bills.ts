import { Component, ChangeDetectionStrategy, signal, computed, inject } from '@angular/core';

import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface Bill {
  id: number;
  title: string;
  category: string;
  amount: number;
  dueDate: string;
  paid: boolean;
}

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './bills.html',
  styleUrl: './bills.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Bills {
  private fb = inject(FormBuilder);

  bills = signal<Bill[]>([
    {
      id: 1,
      title: 'Electricity Bill',
      category: 'Electricity',
      amount: 1850,
      dueDate: '2026-12-15',
      paid: false,
    },
    {
      id: 2,
      title: 'Water Bill',
      category: 'Water',
      amount: 450,
      dueDate: '2026-12-18',
      paid: false,
    },
    {
      id: 3,
      title: 'Internet Bill',
      category: 'Internet',
      amount: 999,
      dueDate: '2026-12-05',
      paid: true,
    },
    { id: 4, title: 'Gas Bill', category: 'Gas', amount: 1100, dueDate: '2026-12-10', paid: false },
  ]);

  editingId = signal<number | null>(null);

  billForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    category: ['Electricity', Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]],
    dueDate: ['', Validators.required],
  });

  totalBills = computed(() => this.bills().reduce((sum, bill) => sum + bill.amount, 0));

  paidAmount = computed(() =>
    this.bills()
      .filter((bill) => bill.paid)
      .reduce((sum, bill) => sum + bill.amount, 0),
  );

  pendingAmount = computed(() =>
    this.bills()
      .filter((bill) => !bill.paid)
      .reduce((sum, bill) => sum + bill.amount, 0),
  );

  overdueBills = computed(() => this.bills().filter((bill) => this.isOverdue(bill)));

  pendingBills = computed(() => this.bills().filter((bill) => !bill.paid));

  isOverdue(bill: Bill): boolean {
    return !bill.paid && bill.dueDate < this.today();
  }

  today(): string {
    const date = new Date();
    const offset = date.getTimezoneOffset() * 60000;

    return new Date(date.getTime() - offset).toISOString().slice(0, 10);
  }

  saveBill(): void {
    if (this.billForm.invalid) {
      this.billForm.markAllAsTouched();
      return;
    }

    const value = this.billForm.getRawValue();
    const id = this.editingId();

    if (id !== null) {
      this.bills.update((items) =>
        items.map((bill) =>
          bill.id === id ? { ...bill, ...value, amount: Number(value.amount) } : bill,
        ),
      );
    } else {
      this.bills.update((items) => [
        {
          id: Date.now(),
          ...value,
          amount: Number(value.amount),
          paid: false,
        },
        ...items,
      ]);
    }

    this.resetForm();
  }

  editBill(bill: Bill): void {
    this.editingId.set(bill.id);

    this.billForm.patchValue({
      title: bill.title,
      category: bill.category,
      amount: bill.amount,
      dueDate: bill.dueDate,
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  markPaid(id: number): void {
    this.bills.update((items) =>
      items.map((bill) => (bill.id === id ? { ...bill, paid: true } : bill)),
    );
  }

  deleteBill(id: number): void {
    this.bills.update((items) => items.filter((bill) => bill.id !== id));

    if (this.editingId() === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId.set(null);

    this.billForm.reset({
      title: '',
      category: 'Electricity',
      amount: 0,
      dueDate: '',
    });
  }
}
