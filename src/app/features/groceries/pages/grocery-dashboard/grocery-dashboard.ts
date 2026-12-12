import { Component, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { GroceryService } from '../../services/grocery.service';
import { GroceryForm } from '../../components/grocery-form/grocery-form';
import { GroceryItem } from '../../models/grocery.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-grocery-dashboard',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, GroceryForm, RouterLink],
  templateUrl: './grocery-dashboard.html',
  styleUrl: './grocery-dashboard.css',
})
export class GroceryDashboard {
  readonly Math = Math;
  readonly groceryService = inject(GroceryService);

  readonly summary = this.groceryService.summary;
  readonly items = this.groceryService.items;
  readonly utilization = this.groceryService.budgetUtilization;

  toggleStatus(id: string): void {
    this.groceryService.togglePurchaseStatus(id);
  }

  deleteItem(id: string): void {
    this.groceryService.deleteItem(id);
  }
  showForm = false;

  selectedGrocery: GroceryItem | null = null;

  openAddForm(): void {
    this.selectedGrocery = null;
    this.showForm = true;
  }

  openEditForm(item: GroceryItem): void {
    this.selectedGrocery = item;
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedGrocery = null;
  }

  saveGrocery(item: Omit<GroceryItem, 'id'> | GroceryItem): void {
    if ('id' in item) {
      this.groceryService.updateItem(item);
    } else {
      this.groceryService.addItem(item);
    }

    this.closeForm();
  }
}
