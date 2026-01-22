import express from 'express';
import transactionRoutes from './routes/transactionRoutes';

const app = express();
const PORT = 3000;

app.use(express.json()); // JSONを扱えるようにする設定

// ルートの登録
app.use('/api', transactionRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
