import { Component, input } from '@angular/core';
import { FinancialSummary } from '../../models/finanicial-summary.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-financial-summary-card',
  styleUrl: './financial-summary-card.css',
  templateUrl: './financial-summary-card.html',
})
export class FinancialSummaryCard {
  summary = input.required<FinancialSummary>();
}
