import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserToken } from '../entities/user-token.entity';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TokensService {
  private oauth2Client: any;
  constructor(
    @InjectRepository(UserToken) private repo: Repository<UserToken>,
    private config: ConfigService,
  ) {
    this.oauth2Client = new google.auth.OAuth2(
      this.config.get('GOOGLE_CLIENT_ID'),
      this.config.get('GOOGLE_CLIENT_SECRET'),
      this.config.get('GOOGLE_REDIRECT_URI'),
    );
  }

  async getAccessTokenForUser(userId: string) {
    const row = await this.repo.findOne({ where: { userId } });
    if (!row || !row.refreshToken) {
      throw new Error('No token stored for this user');
    }

    this.oauth2Client.setCredentials({ refresh_token: row.refreshToken });

    // getAccessToken có thể trả string | { token } | null
    const res = await this.oauth2Client.getAccessToken();
    let accessToken: string | null = null;
    if (typeof res === 'string') accessToken = res;
    else accessToken = (res as any)?.token ?? null;

    if (!accessToken) {
      // fallback explicit refresh cho version cũ
      const r = await this.oauth2Client.refreshAccessToken();
      accessToken = r.credentials.access_token ?? null;
      row.expiryDate = (r.credentials.expiry_date as any) ?? row.expiryDate;
      row.accessToken = accessToken;
      await this.repo.save(row);
    }

    if (!accessToken) throw new Error('Cannot obtain Google access token');

    return { accessToken, email: row.email };
  }
}
