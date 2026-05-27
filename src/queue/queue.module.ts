import { Module } from '@nestjs/common';
import { EmailController } from './queue.controller';
import { EmailProcessor } from './email.processor';

import { BullModule } from '@nestjs/bull';

@Module({
  imports: [
    // tell bull is running in redis -
    BullModule.forRoot({
      redis: {
        host: '127.0.0.1',
        port: 6379,
      },
    }),
    // Create a specific queue for emails
    BullModule.registerQueue({
      name: 'email-queue',
    }),
  ],
  controllers: [EmailController],
  providers: [EmailProcessor],
})
export class QueueModule {}
