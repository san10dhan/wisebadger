export type GroceryCategory =
  | 'Vegetables'
  | 'Fruits'
  | 'Dairy'
  | 'Grains'
  | 'Snacks'
  | 'Beverages'
  | 'Household'
  | 'Personal Care'
  | 'Other';

export type GroceryStatus = 'Purchased' | 'Pending';

export interface GroceryItem {
  id: string;
  name: string;
  category: GroceryCategory;
  quantity: number;
  unit: string;
  price: number;
  purchaseDate: string;
  status: GroceryStatus;
  notes?: string;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  category: GroceryCategory;
  quantity: number;
  unit: string;
  estimatedPrice: number;
  isPurchased: boolean;
}

export interface GrocerySummary {
  totalSpent: number;
  monthlyBudget: number;
  remainingBudget: number;
  previousMonthSpent: number;
  totalItems: number;
  pendingItems: number;
}
