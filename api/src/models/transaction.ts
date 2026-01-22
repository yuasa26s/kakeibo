export interface Transaction {
  id: number;
  date: string;
  amount: number;
  description: string;
  type: 'expense' | 'income';
}

// テスト用のダミーデータ
export const transactions: Transaction[] = [
  {
    id: 1,
    date: '2026-01-12',
    amount: 1200,
    description: 'ランチ',
    type: 'expense',
  },
  {
    id: 2,
    date: '2026-01-13',
    amount: 50000,
    description: '給料',
    type: 'income',
  },
];
