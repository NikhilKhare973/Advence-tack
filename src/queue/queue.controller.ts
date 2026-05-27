import { Controller, Post, Body } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import { ApiBody } from '@nestjs/swagger';

@Controller('email')
export class EmailController {
  constructor(
    @InjectQueue('email-queue')
    private emailQueue: Queue,
  ) {}

  @Post('test')
  @ApiBody({
    // <-block to create a text box and also main DTO use kar sak ta hu
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'nikhil@user.com' },
      },
    },
  })
  async testQueue(@Body('email') email: string) {
    console.log('API called');

    // add job to queue
    const job = await this.emailQueue.add('send-welcome-email', {
      email: email || 'test@example.com',
      message: 'Welcome!',
    });

    console.log('Job added to queue');
    console.log('Job ID is:', job.id);

    // send response quickly
    return {
      message: 'Email is being sent in background',
      jobId: job.id,
    };
  }
}
