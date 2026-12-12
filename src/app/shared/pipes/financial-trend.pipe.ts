import { Pipe, PipeTransform } from '@angular/core';

type FinancialMetric = 'income' | 'expense' | 'savings';

@Pipe({
  name: 'financialTrend',
  standalone: true,
  pure: true,
})
export class FinancialTrendPipe implements PipeTransform {
  transform(value: number | null | undefined, metric: FinancialMetric = 'income'): string {
    if (value == null || !Number.isFinite(value)) {
      return 'No data available';
    }

    if (value === 0) {
      return 'No change';
    }

    const direction = value > 0 ? 'increase' : 'decrease';

    const percentage = `${Math.abs(value)}%`;

    const isPositive = metric === 'expense' ? value < 0 : value > 0;

    const status = isPositive ? 'favourable' : 'unfavourable';

    return `${percentage} ${direction} (${status})`;
  }
}
