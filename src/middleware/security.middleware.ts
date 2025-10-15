import {Middleware} from '@loopback/rest';
import helmet from 'helmet';
import morgan from 'morgan';

export const securityMiddleware: Middleware = async (ctx, next) => {
  const expressHelmet = helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com", "https://fonts.googleapis.com"],
        scriptSrc: ["'self'", "'unsafe-inline'", "http://cdnjs.cloudflare.com", "https://cdnjs.cloudflare.com"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "http://cdnjs.cloudflare.com", "https://cdnjs.cloudflare.com"],
        fontSrc: ["'self'", "https://cdnjs.cloudflare.com", "https://fonts.gstatic.com"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"],
      },
    },
  });
  const expressMorgan = morgan('combined');

  await new Promise((resolve, reject) => {
    expressHelmet(ctx.request, ctx.response, err => (err ? reject(err) : resolve(null)));
  });

  await new Promise((resolve, reject) => {
    expressMorgan(ctx.request, ctx.response, err => (err ? reject(err) : resolve(null)));
  });

  return next();
};
