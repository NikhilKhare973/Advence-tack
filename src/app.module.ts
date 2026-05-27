import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { MulterModule } from './multer/multer.module';
import { RedisModule } from './redis/redis.module';
import { QueueModule } from './queue/queue.module';

@Module({
  imports: [PrismaModule, UserModule, MulterModule, RedisModule, QueueModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
