import { z } from 'zod';

export const expenseSchema = z.object({
  title: z.string().min(1, 'タイトルは必須です'),
  amount: z.number().int().positive('金額は1円以上の整数で入力してください'),
  category: z.enum(['food', 'transport', 'rent', 'entertainment', 'other']),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, '日付はYYYY-MM-DD形式で入力してください'),
});
