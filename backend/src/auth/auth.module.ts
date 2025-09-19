import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserToken } from '../entities/user-token.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserToken])],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
