import { Controller, Get, Query, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';

@Controller('auth/google')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get('url')
  getUrl(@Query('userId') userId: string) {
    return { url: this.authService.getAuthUrl(userId) };
  }

  @Get('callback')
  async callback(
    @Query('code') code: string,
    @Query('state') state: string,
    @Res() res: Response,
  ) {
    const row = await this.authService.handleOAuthCallback(code, state);
    const html = `
      <script>
        window.opener.postMessage({ type: 'oauth-success', userId: '${row.userId}' }, '*');
        window.close();
      </script>`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  }
}
