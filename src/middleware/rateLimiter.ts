import rateLimit from 'express-rate-limit';
import { logger } from '../utils/logger';
import { Request, Response } from 'express';

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  handler: (req: Request, res: Response) => {
    logger.warn(`Rate limit triggered for IP: ${req.ip}`);
    res.status(429).json({
      error: 'Secure gateway rate limit triggered. Please try again later.'
    });
  },
});
