// what is this file used for  ?

// why is it used ?

// how is it used ?
// The auth.guard.ts is the Bouncer standing at the door of the VIP room.

// -----> Think of your API like an exclusive nightclub. <-----

// The JWT Token is the VIP wristband.

// The Controller (API endpoint) is the VIP Room inside the club.

// The auth.guard.ts is the Bouncer standing at the door of the VIP room.

// Why do we use it?
// Once you generate a token, you want to create other APIs that only logged-in users can see (like GET /profile).

// Instead of writing code inside every single API to say "Hey, does this user have a token?", you write an AuthGuard once. You place the Guard in front of your APIs. The Guard checks the user's request, looks for the token, verifies that the token wasn't faked, and either says:

// "Go ahead" (lets them use the API).

// "Access Denied" (throws an Unauthorized error).

// {
//   "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6Ik5pa2hpbEBhZG1pbi5jb20iLCJzdWIiOiJ1c2VyX2lkIiwiaWF0IjoxNzc4NDkzNjQ3LCJleHAiOjE3Nzg1MDQ0NDd9.e4T0W2kkA4q-mnnhIrW_xiGK1xwnycn6mv6l7otsbNw"
// }

import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // get token from headers
    const authHeader = request.headers.authorization;

    // check token exists
    if (!authHeader) {
      throw new UnauthorizedException('No token provided!!!');
    }

    // remove Bearer from token
    const token = authHeader.split(' ')[1];

    try {
      // verify token
      const user = await this.jwtService.verifyAsync(token, {
        secret: 'MY_SUPER_SECRET_KEY',
      });

      // check admin role
      //   if (user.role !== 'admin') {
      //     throw new UnauthorizedException('You are not an admin!');
      //   }

      // save user data in request
      request.user = user;

      return true;
    } catch (err) {
      console.log('JWT Verification Error:');
      throw new UnauthorizedException('Invalid token');
    }
  }
}
