import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api")

  //*sirve para que los datos pasen por un filtro o DTO antes de ser procesados
  app.useGlobalPipes(
    new ValidationPipe({
      //*si el cliente envia datos que no estan en el DTO los ignora
      whitelist: true,
      //*si el cliente envia datos que no estan en el DTO manda un error
      forbidNonWhitelisted: true
    })
  )
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
