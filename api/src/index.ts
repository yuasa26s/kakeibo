import express from 'express';
import expenseRoutes from './routes/expenses';
import { errorHandler } from './middleware/errorHandler';

const app = express();
app.use(express.json());

// ルートの定義
app.use('/api/expenses', expenseRoutes);

// --- 必ずルートの定義よりも後に記述すること ---
app.use(errorHandler);

app.listen(3001, () => console.log('Server running on port 3001'));