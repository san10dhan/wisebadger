import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  computed,
  signal,
} from '@angular/core';

import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-spending-overview',
  standalone: true,
  imports: [],
  templateUrl: './spending-overview.html',
  styleUrl: './spending-overview.css',
})
export class SpendingOverview implements AfterViewInit, OnDestroy {
  readonly selectedPeriod = signal<'week' | 'month' | 'year'>('month');
  readonly monthlyBudget = signal(30000);

  readonly totalSpent = signal(24580);

  readonly daysElapsed = signal(20);

  readonly daysInMonth = signal(30);

  readonly highestSpendingCategory = computed(
    () => [...this.spendingCategories].sort((a, b) => b.amount - a.amount)[0],
  );

  readonly dailyAverage = computed(() =>
    this.daysElapsed() > 0 ? Math.round(this.totalSpent() / this.daysElapsed()) : 0,
  );

  readonly monthlyForecast = computed(() => Math.round(this.dailyAverage() * this.daysInMonth()));

  readonly potentialSavings = computed(() =>
    Math.max(0, this.monthlyForecast() - this.monthlyBudget()),
  );
  readonly periods = [
    { label: 'This week', value: 'week' },
    { label: 'This month', value: 'month' },
    { label: 'This year', value: 'year' },
  ] as const;

  @ViewChild('spendingChart') private spendingChartRef!: ElementRef<HTMLCanvasElement>;

  private spendingChart?: Chart<'line'>;

  onPeriodChange(period: 'week' | 'month' | 'year'): void {
    this.selectedPeriod.set(period);
    this.updateChart(period);
  }

  ngAfterViewInit(): void {
    this.initializeChart();
  }

  private initializeChart(): void {
    const canvas = this.spendingChartRef?.nativeElement;

    if (!canvas) {
      console.error('Spending chart canvas was not found.');
      return;
    }

    const context = canvas.getContext('2d');

    if (!context) {
      console.error('Unable to get chart canvas context.');
      return;
    }

    const config: ChartConfiguration<'line'> = {
      type: 'line',

      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

        datasets: [
          {
            label: 'Monthly Spending',
            data: [18500, 22000, 19800, 24500, 21300, 24580],

            borderColor: '#159765',
            backgroundColor: 'rgba(21, 151, 101, 0.10)',

            borderWidth: 3,
            tension: 0.4,
            fill: true,

            pointRadius: 4,
            pointHoverRadius: 6,

            pointBackgroundColor: '#159765',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
          },
        ],
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            display: false,
          },

          tooltip: {
            backgroundColor: '#182230',
            padding: 12,

            callbacks: {
              label: (context) => {
                const value = context.parsed.y ?? 0;

                return ` Spending: ₹${value.toLocaleString('en-IN')}`;
              },
            },
          },
        },

        scales: {
          x: {
            grid: {
              display: false,
            },
            border: {
              display: false,
            },
          },

          y: {
            beginAtZero: true,

            grid: {
              color: '#edf0f4',
            },

            border: {
              display: false,
              dash: [4, 4],
            },

            ticks: {
              callback: (value) => `₹${Number(value) / 1000}k`,
            },
          },
        },
      },
    };

    this.spendingChart = new Chart(context, config);
  }

  ngOnDestroy(): void {
    this.spendingChart?.destroy();
  }
  private readonly chartData = {
    week: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      values: [1200, 1800, 950, 2100, 1600, 2800, 1900],
    },

    month: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      values: [5200, 6800, 5700, 6880],
    },

    year: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      values: [18500, 22000, 19800, 24500, 21300, 24580, 26800, 23100, 25400, 27900, 24100, 29500],
    },
  };
  private updateChart(period: 'week' | 'month' | 'year'): void {
    if (!this.spendingChart) {
      return;
    }

    const data = this.chartData[period];

    this.spendingChart.data.labels = data.labels;
    this.spendingChart.data.datasets[0].data = data.values;

    this.spendingChart.update();
  }
  readonly spendingCategories = [
    {
      name: 'Groceries',
      icon: 'bi-basket2',
      amount: 8500,
      percentage: 35,
      color: '#159765',
    },
    {
      name: 'Utilities',
      icon: 'bi-lightning-charge',
      amount: 5200,
      percentage: 21,
      color: '#e9a23b',
    },
    {
      name: 'Household',
      icon: 'bi-house',
      amount: 4880,
      percentage: 20,
      color: '#6488e5',
    },
    {
      name: 'Transportation',
      icon: 'bi-car-front',
      amount: 3000,
      percentage: 12,
      color: '#9b72cf',
    },
    {
      name: 'Others',
      icon: 'bi-three-dots',
      amount: 3000,
      percentage: 12,
      color: '#98a2b3',
    },
  ] as const;
}
