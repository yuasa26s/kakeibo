import { Router } from 'express';
import { z } from 'zod';
import { expenseSchema } from '../schemas/expense.schema';

const router = Router(); // これで 'router' の no-undef が解消

// メモリ内データ（本来はDBから取得。これで 'dummyData' の no-undef が解消）
let dummyData = [
  { id: '1', title: 'ランチ', amount: 1200, category: 'food', date: '2026-01-22' },
];

// GET: 一覧取得
router.get('/', (req, res) => {
  res.json(dummyData);
});

// POST: 登録（バリデーション実装）
router.post('/', (req, res) => {
  try {
    // リクエストの中身をスキーマで検証
    const validatedData = expenseSchema.parse(req.body);

    const newExpense = {
      id: Date.now().toString(),
      ...validatedData,
    };

    dummyData.push(newExpense);
    res.status(201).json(newExpense);
  } catch (error) {
    if (error instanceof z.ZodError) {
      // 不正なデータの場合は 400 エラーを返す
      return res.status(400).json({ errors: error.errors });
    }
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;