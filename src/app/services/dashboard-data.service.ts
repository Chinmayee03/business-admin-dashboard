import { Injectable } from '@angular/core';
import { KPI, Transaction } from '../models/dashboard.model';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DashboardDataService {
  constructor(private http: HttpClient) {}

  // Mock API using Observable
  getKpis(): Observable<KPI[]> {
    return of([
      {
        title: 'Total Users',
        value: '1,245',
        icon: 'group',
        trend: 'up',
        percentage: '8%',
        subtitle: 'vs last month',
      },
      {
        title: 'Revenue',
        value: '£32,400',
        icon: 'payments',
        trend: 'up',
        percentage: '12%',
        subtitle: 'vs last month',
      },
      {
        title: 'Orders',
        value: '845',
        icon: 'shopping_cart',
        trend: 'down',
        percentage: '5%',
        subtitle: 'vs last month',
      },
      {
        title: 'Growth',
        value: '18%',
        icon: 'trending_up',
        trend: 'up',
        percentage: '3%',
        subtitle: 'vs last month',
      },
    ]);
  }
  getTransactions(): Observable<Transaction[]> {
    return of([
      {
        customer: 'John Doe',
        amount: '£120.00',
        status: 'Paid',
        date: '02 Jan 2026',
      },
      {
        customer: 'Emma Watson',
        amount: '£340.00',
        status: 'Pending',
        date: '01 Jan 2026',
      },
      {
        customer: 'Liam Smith',
        amount: '£560.00',
        status: 'Paid',
        date: '30 Dec 2025',
      },
    ]);
  }
}
