import app from './app';
import { logger } from './utils/logger';
import { env } from './config/env';

const PORT = env.port;

const server = app.listen(PORT, () => {
  logger.info(`Enterprise API Gateway listening on port ${PORT}`);
});

// Graceful shutdown
const shutdown = (signal: string) => {
  logger.info(`${signal} received: closing HTTP server`);
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
