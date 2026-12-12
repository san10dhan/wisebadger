export interface Budget {
  id: number;
  category: string;
  limit: number;
  spent: number;
  month: string;
  notes?: string;
}

export type BudgetCategory =
  | 'Groceries'
  | 'Utilities'
  | 'Household'
  | 'Transportation'
  | 'Healthcare'
  | 'Entertainment'
  | 'Other';
