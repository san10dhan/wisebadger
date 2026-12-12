import { computed, Injectable, signal } from '@angular/core';
import { GroceryItem, GrocerySummary, ShoppingListItem } from '../models/grocery.model';

@Injectable({
  providedIn: 'root',
})
export class GroceryService {
  private readonly _items = signal<GroceryItem[]>([
    {
      id: '1',
      name: 'Rice',
      category: 'Grains',
      quantity: 10,
      unit: 'kg',
      price: 650,
      purchaseDate: '2026-12-02',
      status: 'Purchased',
    },
    {
      id: '2',
      name: 'Milk',
      category: 'Dairy',
      quantity: 5,
      unit: 'litres',
      price: 300,
      purchaseDate: '2026-12-05',
      status: 'Purchased',
    },
    {
      id: '3',
      name: 'Vegetables',
      category: 'Vegetables',
      quantity: 5,
      unit: 'kg',
      price: 250,
      purchaseDate: '2026-12-08',
      status: 'Purchased',
    },
    {
      id: '4',
      name: 'Cooking Oil',
      category: 'Other',
      quantity: 2,
      unit: 'litres',
      price: 350,
      purchaseDate: '2026-12-09',
      status: 'Pending',
    },
  ]);

  private readonly _shoppingList = signal<ShoppingListItem[]>([]);

  private readonly _monthlyBudget = signal<number>(6000);

  // Public reactive state

  readonly items = this._items.asReadonly();

  readonly shoppingList = this._shoppingList.asReadonly();

  readonly monthlyBudget = this._monthlyBudget.asReadonly();

  // Computed values

  readonly purchasedItems = computed(() =>
    this.items().filter((item) => item.status === 'Purchased'),
  );

  readonly pendingItems = computed(() => this.items().filter((item) => item.status === 'Pending'));

  readonly totalSpent = computed(() =>
    this.purchasedItems().reduce((total, item) => total + item.price, 0),
  );

  readonly remainingBudget = computed(() => this.monthlyBudget() - this.totalSpent());

  readonly budgetUtilization = computed(() =>
    this.monthlyBudget() > 0 ? (this.totalSpent() / this.monthlyBudget()) * 100 : 0,
  );

  readonly summary = computed<GrocerySummary>(() => ({
    totalSpent: this.totalSpent(),
    monthlyBudget: this.monthlyBudget(),
    remainingBudget: this.remainingBudget(),
    previousMonthSpent: 0,
    totalItems: this.items().length,
    pendingItems: this.pendingItems().length,
  }));

  // Grocery CRUD operations

  addItem(item: Omit<GroceryItem, 'id'>): void {
    const newItem: GroceryItem = {
      ...item,
      id: crypto.randomUUID(),
    };

    this._items.update((items) => [...items, newItem]);
  }

  updateItem(updatedItem: GroceryItem): void {
    this._items.update((items) =>
      items.map((item) => (item.id === updatedItem.id ? updatedItem : item)),
    );
  }

  deleteItem(id: string): void {
    this._items.update((items) => items.filter((item) => item.id !== id));
  }

  togglePurchaseStatus(id: string): void {
    this._items.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'Purchased' ? 'Pending' : 'Purchased',
            }
          : item,
      ),
    );
  }

  // Budget management

  updateMonthlyBudget(amount: number): void {
    if (Number.isFinite(amount) && amount >= 0) {
      this._monthlyBudget.set(amount);
    }
  }

  // Shopping list operations

  addToShoppingList(item: Omit<ShoppingListItem, 'id'>): void {
    this._shoppingList.update((items) => [
      ...items,
      {
        ...item,
        id: crypto.randomUUID(),
      },
    ]);
  }

  toggleShoppingListItem(id: string): void {
    this._shoppingList.update((items) =>
      items.map((item) => (item.id === id ? { ...item, isPurchased: !item.isPurchased } : item)),
    );
  }

  removeFromShoppingList(id: string): void {
    this._shoppingList.update((items) => items.filter((item) => item.id !== id));
  }
}
