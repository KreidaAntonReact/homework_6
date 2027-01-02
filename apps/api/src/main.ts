import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { CoreModule } from '@/core/core.module';

async function bootstrap() {
  const app = await NestFactory.create(CoreModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
