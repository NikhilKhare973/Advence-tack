import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    // Register the JwtModule so the service is available
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'fallback-secret-key',
      signOptions: { expiresIn: '5h' },
    }),
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
