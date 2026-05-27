import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'Nikhil Khare',
    // description: 'Full name of the user',
  })
  @IsString()
  readonly name!: string;

  @ApiProperty({
    example: 'Nikhil@User.com',
  })
  @IsEmail()
  readonly email!: string;

  @ApiProperty({
    example: 'password',
  })
  @IsString()
  readonly password!: string;

  @ApiProperty({
    example:
      'Hello, I am Nikhil Khare - is store later in caching in redis in RAM memory',
  })
  @IsString()
  message!: string;
}
