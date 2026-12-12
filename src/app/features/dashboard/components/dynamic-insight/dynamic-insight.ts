import { Component, ViewChild, ViewContainerRef, ComponentRef, OnDestroy } from '@angular/core';

import { FinancialInsight } from '../financial-insight/financial-insight';

@Component({
  selector: 'app-dynamic-insights',
  standalone: true,
  template: `
    <div class="card dashboard-card">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h5 class="section-heading mb-0">Smart Financial Insights</h5>

          <button class="btn btn-sm btn-outline-success" (click)="loadInsight()">
            Generate Insight
          </button>
        </div>

        <ng-container #insightContainer></ng-container>
      </div>
    </div>
  `,
})
export class DynamicInsights implements OnDestroy {
  @ViewChild('insightContainer', {
    read: ViewContainerRef,
    static: true,
  })
  private container!: ViewContainerRef;

  private componentRef?: ComponentRef<FinancialInsight>;

  loadInsight(): void {
    this.container.clear();

    this.componentRef = this.container.createComponent(FinancialInsight);

    this.componentRef.setInput('title', 'Monthly Savings Opportunity');

    this.componentRef.setInput(
      'message',
      'Your household can potentially save more by reviewing grocery and utility expenses.',
    );
  }

  ngOnDestroy(): void {
    this.componentRef?.destroy();
  }
}
