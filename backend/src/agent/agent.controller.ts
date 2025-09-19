import { Controller, Post, Body, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Controller('agent')
export class AgentController {
  constructor(private readonly config: ConfigService) {}

  @Post('chat')
  async chat(@Body() body: { userId: string; message: string }) {
    const url = this.config.get<string>('N8N_WEBHOOK_URL');
    try {
      const resp = await axios.post(url!, body, { timeout: 60_000 });
      return resp.data;
    } catch (e: any) {
      console.error('[n8n webhook error]', {
        url,
        status: e?.response?.status,
        data: e?.response?.data,
        message: e?.message,
      });
      throw new InternalServerErrorException(e?.response?.data || 'n8n webhook failed');
    }
  }
}
