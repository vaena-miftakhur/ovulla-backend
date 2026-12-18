import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  const configuredOrigins = process.env.CORS_ORIGINS?.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({
    origin:
      configuredOrigins?.length
        ? configuredOrigins
        : /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();