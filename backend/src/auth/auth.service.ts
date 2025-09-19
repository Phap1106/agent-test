import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserToken } from '../entities/user-token.entity';

const SCOPES = [
  'openid',
  'profile',
  'email',
  'https://www.googleapis.com/auth/gmail.readonly',
];

@Injectable()
export class AuthService {
  private oauth2Client: any;
  constructor(
    private config: ConfigService,
    @InjectRepository(UserToken) private repo: Repository<UserToken>,
  ) {
    this.oauth2Client = new google.auth.OAuth2(
      this.config.get('GOOGLE_CLIENT_ID'),
      this.config.get('GOOGLE_CLIENT_SECRET'),
      this.config.get('GOOGLE_REDIRECT_URI'),
    );
  }

 getAuthUrl(userId: string) {
  const url = this.oauth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: SCOPES,
    state: JSON.stringify({ userId }),
  });
  console.log('[OAuth URL]', url);
  console.log('[Redirect URI]', this.config.get('GOOGLE_REDIRECT_URI'));
  return url;
}


  async handleOAuthCallback(code: string, state: string) {
    const { tokens } = await this.oauth2Client.getToken(code);
    const s = JSON.parse(state || '{}');
    const userId = s.userId;

    let row = await this.repo.findOne({ where: { userId } });
    if (!row) row = this.repo.create({ userId });

 row.accessToken = tokens.access_token ?? null;
if (tokens.refresh_token) row.refreshToken = tokens.refresh_token;
row.expiryDate = tokens.expiry_date ?? null;

// (tùy chọn) lấy email qua userinfo; để tối giản, giữ null cũng được
row.email = row.email ?? null;

await this.repo.save(row);
return row;
  }

  
}
