import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import { LogauthDto } from './dto/logic-auth.dto';
import { PrismaService } from '../prisma/prisma.service';

import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LogauthDto) {
    // 1. Validate user (e.g., check database)
    // 2. If valid, generate token:
    const payload = { email: loginDto.email };
    return {
      access_token: await this.jwtService.signAsync(payload, {
        secret: 'MY_SUPER_SECRET_KEY',
      }),
    };
  }

  async createUser(createUserData: CreateUserDto) {
    const user = await this.prisma.user.create({ data: createUserData });
    return user;
  }

  async findAll() {
    return await this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  async remove(id: number) {
    const user = await this.prisma.user.delete({
      where: { id },
    });
    return user;
  }
}
