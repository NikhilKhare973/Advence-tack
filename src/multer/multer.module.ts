import { Module } from '@nestjs/common';
import { MulterController } from './multer.controller';
import { MulterService } from './multer.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: 'MY_SUPER_SECRET_KEY',
    }),
  ],
  controllers: [MulterController],
  providers: [MulterService],
})
export class MulterModule {}
