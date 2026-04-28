import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import { rateLimiter } from './middleware/rateLimiter';
import { errorHandler } from './middleware/errorHandler';
import healthRouter from './routes/health';
import { logger } from './utils/logger';

const app = express();

// 1. Helmet
app.use(helmet());

// 2. JSON body parser (strict 10kb limit)
app.use(express.json({ limit: '10kb' }));

// 3. Rate Limiter
app.use(rateLimiter);

// 4. Winston Request Logging
app.use((req: Request, res: Response, next: NextFunction) => {
  logger.info('Incoming Request', {
    method: req.method,
    url: req.url,
    ip: req.ip
  });
  next();
});

// 5. Health Route
app.use('/health', healthRouter);

// 6. Centralized Error Handler
app.use(errorHandler);

export default app;
