import { Controller, Get, Param, Headers } from '@nestjs/common';
import { TokensService } from './tokens.service';
import { ConfigService } from '@nestjs/config';

@Controller('tokens')
export class TokensController {
  constructor(private tokensService: TokensService, private config: ConfigService) {}

  @Get(':userId')
  async get(@Param('userId') userId: string, @Headers('x-api-key') apiKey: string) {
    if (apiKey !== this.config.get('API_KEY_SECRET')) {
      return { error: 'unauthorized' };
    }
    return this.tokensService.getAccessTokenForUser(userId);
  }
}
