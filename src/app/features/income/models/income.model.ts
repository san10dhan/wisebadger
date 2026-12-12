export interface Income {
  id: number;
  title: string;
  source: string;
  amount: number;
  date: string;
  paymentMethod: string;
  notes?: string;
}

export type IncomeSource = 'Salary' | 'Business' | 'Freelance' | 'Investment' | 'Rental' | 'Other';
