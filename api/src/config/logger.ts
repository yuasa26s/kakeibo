// api/src/config/logger.ts
import winston from 'winston';

// 環境変数 LOG_LEVEL (debug, info, warn, error) を取得
const level = process.env.LOG_LEVEL || 'info';

const logger = winston.createLogger({
  level: level,
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.json(), // JSON形式で出力（コンテナや解析ツールと相性が良い）
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(), // ログレベルに色をつける
        winston.format.simple(), // コンソールで見やすい形式
      ),
    }),
  ],
});

export default logger;
