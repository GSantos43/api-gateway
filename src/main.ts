import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { TimeoutInterceptor } from './interceptors/timeout.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });


  app.useGlobalInterceptors(new TimeoutInterceptor());


  await app.listen(process.env.PORT ?? 8080);

  const url = await app.getUrl();
  console.log(`Gateway rodando em `, url);
}

await bootstrap();
