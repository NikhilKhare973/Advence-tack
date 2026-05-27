import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('email-queue')
export class EmailProcessor {
  @Process('send-welcome-email')
  async sendEmail(job: Job) {
    console.log('Job started');
    console.log('User data:', job.data);

    await new Promise((done) => {
      setTimeout(done, 3000);
    });

    console.log('Welcome email sent');
  }
}
