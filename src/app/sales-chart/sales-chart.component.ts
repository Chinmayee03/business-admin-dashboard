import { Component } from '@angular/core';
import {
  ChartConfiguration,
  ChartType,
  Chart,
  registerables,
  ChartOptions,
} from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-sales-chart',
  templateUrl: './sales-chart.component.html',
  styleUrls: ['./sales-chart.component.scss'],
})
export class SalesChartComponent {
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [12000, 15000, 14000, 18000, 21000, 24000],
        label: 'Revenue (£)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    // scales: { x: {}, y: { beginAtZero: true } },
    plugins: {
      legend: {
        display: true,
      },
    },
  };
  public lineChartType: 'line' = 'line';
}
