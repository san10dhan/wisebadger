import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'budgetStatus',
  standalone: true,
})
export class BudgetStatusPipe implements PipeTransform {
  transform(spent: number, budget: number): string {
    if (!Number.isFinite(spent) || !Number.isFinite(budget) || spent < 0 || budget <= 0) {
      return 'Invalid budget';
    }

    const percentage = (spent / budget) * 100;

    if (percentage >= 100) {
      return 'Budget exceeded';
    }

    if (percentage >= 80) {
      return 'Near limit';
    }

    if (percentage >= 50) {
      return 'Moderate spending';
    }

    return 'Healthy';
  }
}
