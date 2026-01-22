import { Request, Response, NextFunction } from 'express';

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err: any, req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || 500;
  res.status(status).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
};