import { Body, Controller, Get, HttpCode, HttpStatus, NotImplementedException, Post, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalStrategy } from './strategies/local.strategy';
import { PassPortLocalGuard } from './guard/passport-local.guard';
import { PassportJwtAuthGuard } from './guard/passport-jwt.guard';

@Controller('auth-v2')
export class PassportAuthController {
    constructor (private authService: AuthService, private localStrategy: LocalStrategy) {}

    @HttpCode(HttpStatus.OK)
    @UseGuards(PassPortLocalGuard)
    @Post('login')
    async login (@Request() request) {
        return this.authService.signIn(request);
        
    }

    @Get ('me')
    @UseGuards(PassportJwtAuthGuard)
    async getUserLoggedInfo(@Request() request) {
        return request.user;
    }
}
