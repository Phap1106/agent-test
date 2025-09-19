import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserToken } from './entities/user-token.entity';
import { AuthModule } from './auth/auth.module';
import { TokensModule } from './tokens/tokens.module';
import { AgentModule } from './agent/agent.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [UserToken],
      synchronize: true,
    }),
    AuthModule,
    TokensModule,
    AgentModule,
  ],
})
export class AppModule {}
