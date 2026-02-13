import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { PassportAuthController } from './passport-auth.controller';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt-strategy';
 
@Module({
  imports: [
    UserModule,
    JwtModule.registerAsync
    (
      {
        global: true,
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          secret: config.get<string>('LOCAL_JWT_SECRET'),
          signOptions: { expiresIn: '30m' },
        }),
      },
    ),
    PassportModule,
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController, PassportAuthController],
})
export class AuthModule {}
