import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
 
@Module({
  imports: [
    UserModule,
    JwtModule.registerAsync
    (
      {
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          secret: config.get<string>('LOCAL_JWT_SECRET'),
          signOptions: { expiresIn: '30m' },
          global: true,
        }),
      },
    ),

  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
