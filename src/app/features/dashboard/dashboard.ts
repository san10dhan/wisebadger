import { Component } from '@angular/core';
import { FinancialSummaryCard } from './components/financial-summary-card/financial-summary-card';
import { FinancialSummary } from './models/finanicial-summary.model';
import { SpendingOverview } from './components/spending-overview/spending-overview';
import { AppCard } from '../../shared/components/app-card/app-card';
import { DynamicInsights } from './components/dynamic-insight/dynamic-insight';

@Component({
  imports: [FinancialSummaryCard, SpendingOverview, AppCard, DynamicInsights],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  financialSummaries: FinancialSummary[] = [
    {
      id: 'income',
      title: 'Monthly Income',
      amount: 75000,
      description: 'vs. previous month',
      type: 'income',
      changePercentage: 12,
      indicatorStatus: 'positive',
    },
    {
      id: 'expense',
      title: 'Monthly Expenses',
      amount: 32000,
      description: 'vs. previous month',
      type: 'expense',
      changePercentage: 5,
      indicatorStatus: 'positive',
    },
    {
      id: 'savings',
      title: 'Monthly Savings',
      amount: 43000,
      description: 'vs. previous month',
      type: 'savings',
      changePercentage: 18,
      indicatorStatus: 'positive',
    },
    {
      id: 'balance',
      title: 'Available Balance',
      amount: 43000,
      description: 'Current financial position',
      type: 'balance',
      indicatorLabel: 'Healthy',
      indicatorStatus: 'positive',
    },
  ];
}
