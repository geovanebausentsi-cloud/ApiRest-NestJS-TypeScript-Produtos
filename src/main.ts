import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(
    {
      allowedHeaders: '*',// -> (aceita requisição de qualquer origem)
      origin: '*', // -> (aceita requisição de qualquer origem)
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      // -> (metodos aceitos)
    }
  );
  await app.listen(3000);
}
bootstrap();