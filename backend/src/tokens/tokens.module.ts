import { Module } from '@nestjs/common';
import { TokensService } from './tokens.service';
import { TokensController } from './tokens.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserToken } from '../entities/user-token.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserToken])],
  providers: [TokensService],
  controllers: [TokensController],
})
export class TokensModule {}
