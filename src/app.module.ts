import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ActionsModule } from './actions/actions.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/user.entinty';
import { AuthModule } from './auth/auth.module';
import * as path from 'path';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    UserModule, 
    ActionsModule, 
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: path.resolve(__dirname, '..', 'database', 'test.db'),
      entities: [User],
      synchronize: true,
      logging: true,
    }), 
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}