import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { apiPort } from './config/server';
import { AppModule } from './app.module';

export async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(apiPort);
  return app;
}

if (require.main === module) void bootstrap();
