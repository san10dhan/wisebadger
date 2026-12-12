import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div class="card dashboard-card h-100">
      <div class="card-header bg-transparent border-0">
        <ng-content select="[card-header]">
          <h5 class="section-heading">{{ title() }}</h5>
        </ng-content>
      </div>

      <div class="card-body">
        <ng-content>
          <p class="text-muted">No content available.</p>
        </ng-content>
      </div>

      <div class="card-footer bg-transparent border-0">
        <ng-content select="[card-footer]"></ng-content>
      </div>
    </div>
  `,
})
export class AppCard {
  title = input('Financial Overview');
}
