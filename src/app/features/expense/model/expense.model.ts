export interface Expense {
  id: number;
  title: string;
  category: string;
  amount: number;
  date: string;
  paymentMethod: string;
  notes?: string;
}

export type ExpenseCategory =
  | 'Groceries'
  | 'Utilities'
  | 'Household'
  | 'Transportation'
  | 'Healthcare'
  | 'Entertainment'
  | 'Other';
