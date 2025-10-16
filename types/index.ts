export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: Date;
  type: 'expense' | 'income';
}

export interface AppState {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  getTotalExpenses: () => number;
  getTotalIncome: () => number;
  getBalance: () => number;
}
