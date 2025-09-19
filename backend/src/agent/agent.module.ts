import { Module } from '@nestjs/common';
import { AgentController } from './agent.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  controllers: [AgentController],
})
export class AgentModule {}
