import { describe, it, expect } from 'vitest';
import { expenseSchema } from './expense.schema';

describe('Expense Schema Validation', () => {
  // 正常系
  it('正しいデータでバリデーションを通過すること', () => {
    const validData = {
      title: 'ランチ',
      amount: 1200,
      category: 'food',
      date: '2026-01-19',
    };
    expect(() => expenseSchema.parse(validData)).not.toThrow();
  });

  // 異常系: タイトル未入力
  it('タイトルが空の場合にエラーを出すこと', () => {
    const invalidData = {
      title: '',
      amount: 1000,
      category: 'food',
      date: '2026-01-19',
    };
    expect(() => expenseSchema.parse(invalidData)).toThrow();
  });

  // 異常系: 金額がマイナス
  it('金額がマイナスの場合にエラーを出すこと', () => {
    const invalidData = {
      title: 'おやつ',
      amount: -100,
      category: 'food',
      date: '2026-01-19',
    };
    expect(() => expenseSchema.parse(invalidData)).toThrow();
  });
});
