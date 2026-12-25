import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const port = config.get<number>('PORT') ?? 3000;
  await app.listen(port);

  // KNOW-8: log the intended DB target on boot (password masked) — no connection yet.
  const dbRaw = config.get<string>('DATABASE_URL') ?? '(DATABASE_URL not set)';
  const db = dbRaw.replace(/:\/\/([^:]+):[^@]+@/, '://$1:***@');
  console.log(`ai-chat-api listening on :${port} · DB target: ${db}`);
}
await bootstrap();
