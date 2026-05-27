import { ApiProperty } from '@nestjs/swagger';

export class LogauthDto {
  @ApiProperty({
    example: 'nikhil@Admin.com',
  })
  name!: string;
  @ApiProperty({
    example: '12345',
  })
  email!: string;
}
