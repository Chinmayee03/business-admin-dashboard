export interface KPI {
  title: string;
  value: string;
  icon: string;
  trend: 'up' | 'down';
  percentage: string;
  subtitle: string;
}

export interface Transaction {
  customer: string;
  amount: string;
  status: 'Paid' | 'Pending';
  date: string;
}
