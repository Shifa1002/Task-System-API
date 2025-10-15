import {Middleware} from '@loopback/rest';
import winston from 'winston';

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
  ),
  transports: [new winston.transports.Console()],
});

// Log levels: error, warn, info, http, verbose, debug
export const logMiddleware: Middleware = async (ctx, next) => {
  logger.http(`${ctx.request.method} ${ctx.request.url}`);
  try {
    const result = await next();
    logger.info(`Response status: ${ctx.response.statusCode}`);
    return result;
  } catch (err) {
    logger.error(`Error: ${err.message}`);
    throw err;
  }
};
