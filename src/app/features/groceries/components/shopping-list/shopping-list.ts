import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroceryCategory } from '../../models/grocery.model';
import { GroceryService } from '../../services/grocery.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shopping-list',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './shopping-list.html',
  styleUrl: './shopping-list.css',
})
export class ShoppingList {
  private readonly service = inject(GroceryService);

  readonly items = this.service.shoppingList;

  readonly pendingItems = computed(() => this.items().filter((item) => !item.isPurchased));

  readonly purchasedItems = computed(() => this.items().filter((item) => item.isPurchased));

  readonly totalCost = computed(() =>
    this.pendingItems().reduce((total, item) => total + item.estimatedPrice, 0),
  );

  readonly categories: GroceryCategory[] = [
    'Vegetables',
    'Fruits',
    'Dairy',
    'Grains',
    'Snacks',
    'Beverages',
    'Household',
    'Personal Care',
    'Other',
  ];

  name = '';
  category: GroceryCategory = 'Vegetables';
  quantity = 1;
  unit = 'kg';
  price = 0;

  addItem(): void {
    if (
      !this.name.trim() ||
      !Number.isFinite(this.quantity) ||
      !Number.isFinite(this.price) ||
      this.quantity <= 0 ||
      this.price < 0
    )
      return;

    this.service.addToShoppingList({
      name: this.name.trim(),
      category: this.category,
      quantity: this.quantity,
      unit: this.unit,
      estimatedPrice: this.price,
      isPurchased: false,
    });

    this.name = '';
    this.quantity = 1;
    this.price = 0;
  }

  toggleItem(id: string): void {
    this.service.toggleShoppingListItem(id);
  }

  deleteItem(id: string): void {
    this.service.removeFromShoppingList(id);
  }
}
