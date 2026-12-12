import { Component, input } from '@angular/core';

@Component({
  selector: 'app-financial-insight',
  standalone: true,
  template: `
    <div class="alert alert-success mb-0">
      <h6 class="fw-bold mb-2">
        {{ title() }}
      </h6>

      <p class="mb-0">
        {{ message() }}
      </p>
    </div>
  `,
})
export class FinancialInsight {
  title = input('Financial Insight');

  message = input('Your financial insights will appear here.');
}
