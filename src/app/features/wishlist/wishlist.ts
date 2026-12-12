import { Component, ChangeDetectionStrategy, signal, computed, inject } from '@angular/core';

import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type Priority = 'High' | 'Medium' | 'Low';

interface WishlistItem {
  id: number;
  title: string;
  category: string;
  targetAmount: number;
  savedAmount: number;
  targetDate: string;
  priority: Priority;
  purchased: boolean;
}

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Wishlist {
  private fb = inject(FormBuilder);

  items = signal<WishlistItem[]>([
    {
      id: 1,
      title: 'New Laptop',
      category: 'Electronics',
      targetAmount: 65000,
      savedAmount: 25000,
      targetDate: '2027-03-01',
      priority: 'High',
      purchased: false,
    },
    {
      id: 2,
      title: 'Washing Machine',
      category: 'Home Appliances',
      targetAmount: 30000,
      savedAmount: 15000,
      targetDate: '2027-02-15',
      priority: 'Medium',
      purchased: false,
    },
    {
      id: 3,
      title: 'Family Vacation',
      category: 'Travel',
      targetAmount: 50000,
      savedAmount: 10000,
      targetDate: '2027-06-01',
      priority: 'Low',
      purchased: false,
    },
  ]);

  wishlistForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    category: ['Electronics', Validators.required],
    targetAmount: [0, [Validators.required, Validators.min(1)]],
    savedAmount: [0, [Validators.required, Validators.min(0)]],
    targetDate: ['', Validators.required],
    priority: ['Medium' as Priority, Validators.required],
  });

  totalWishlistValue = computed(() =>
    this.items().reduce((sum, item) => sum + item.targetAmount, 0),
  );

  totalSaved = computed(() => this.items().reduce((sum, item) => sum + item.savedAmount, 0));

  remainingAmount = computed(() =>
    this.items()
      .filter((item) => !item.purchased)
      .reduce((sum, item) => sum + Math.max(0, item.targetAmount - item.savedAmount), 0),
  );

  completedItems = computed(() => this.items().filter((item) => item.purchased).length);

  activeItems = computed(() => this.items().filter((item) => !item.purchased));

  overallProgress = computed(() => {
    const active = this.activeItems();

    if (!active.length) {
      return 100;
    }

    const target = active.reduce((sum, item) => sum + item.targetAmount, 0);

    const saved = active.reduce(
      (sum, item) => sum + Math.min(item.savedAmount, item.targetAmount),
      0,
    );

    return target ? Math.round((saved / target) * 100) : 0;
  });

  getProgress(item: WishlistItem): number {
    if (item.targetAmount <= 0) {
      return 0;
    }

    return Math.min(100, Math.round((item.savedAmount / item.targetAmount) * 100));
  }

  addItem(): void {
    if (this.wishlistForm.invalid) {
      this.wishlistForm.markAllAsTouched();
      return;
    }

    const value = this.wishlistForm.getRawValue();

    if (value.savedAmount > value.targetAmount) {
      this.wishlistForm.controls.savedAmount.setErrors({
        exceedsTarget: true,
      });
      return;
    }

    this.items.update((items) => [
      {
        id: Date.now(),
        ...value,
        targetAmount: Number(value.targetAmount),
        savedAmount: Number(value.savedAmount),
        purchased: false,
      },
      ...items,
    ]);

    this.wishlistForm.reset({
      title: '',
      category: 'Electronics',
      targetAmount: 0,
      savedAmount: 0,
      targetDate: '',
      priority: 'Medium',
    });
  }

  updateSavings(id: number): void {
    const item = this.items().find((item) => item.id === id);

    if (!item || item.purchased) {
      return;
    }

    const amount = window.prompt(
      `Enter total savings for ${item.title}:`,
      item.savedAmount.toString(),
    );

    if (amount === null) {
      return;
    }

    const saved = Number(amount);

    if (!Number.isFinite(saved) || saved < 0 || saved > item.targetAmount) {
      window.alert('Enter a valid amount between ₹0 and the target amount.');
      return;
    }

    this.items.update((items) =>
      items.map((current) => (current.id === id ? { ...current, savedAmount: saved } : current)),
    );
  }

  markPurchased(id: number): void {
    this.items.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              savedAmount: item.targetAmount,
              purchased: true,
            }
          : item,
      ),
    );
  }

  deleteItem(id: number): void {
    this.items.update((items) => items.filter((item) => item.id !== id));
  }

  priorityClass(priority: Priority): string {
    return priority.toLowerCase();
  }
}
