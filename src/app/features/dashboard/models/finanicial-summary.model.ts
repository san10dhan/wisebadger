export type FinancialSummaryType = 'income' | 'expense' | 'savings' | 'balance';
export type FinancialIndicatorStatus = 'positive' | 'negative' | 'neutral' | 'warning';
export interface FinancialSummary {
  id: FinancialSummaryType;
  title: string;
  amount: number;
  description: string;
  type: FinancialSummaryType;
  changePercentage?: number;
  indicatorStatus?: FinancialIndicatorStatus;
  indicatorLabel?: string;
}
