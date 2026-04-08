import { Component, OnInit } from '@angular/core';
import { DashboardDataService } from '../services/dashboard-data.service';
import { Transaction } from '../models/dashboard.model';

@Component({
  selector: 'app-transactions-table',
  templateUrl: './transactions-table.component.html',
  styleUrls: ['./transactions-table.component.scss'],
})
export class TransactionsTableComponent implements OnInit {
  transactions: Transaction[] = [];

  constructor(private dashboardService: DashboardDataService) {}

  ngOnInit(): void {
    this.dashboardService.getTransactions().subscribe({
      next: (data) => (this.transactions = data),
      error: (err) => console.error(err),
    });
  }
}
