import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { BookModule } from '@/modules/book/book.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
    }),
    BookModule,
  ],
})
export class CoreModule {}
