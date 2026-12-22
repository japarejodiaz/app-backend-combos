import { Injectable } from '@nestjs/common';

import {
  randomBytes,
  createHash,
} from 'node:crypto';

export interface GeneratedQrToken {
  token: string;
  tokenHash: string;
}

@Injectable()
export class GenerateQrTokenService {

  generate(): GeneratedQrToken {

    const token = randomBytes(32)
      .toString('base64url');

    const tokenHash = this.hash(token);

    return {
      token,
      tokenHash,
    };
  }

  hash(token: string): string {

    return createHash('sha256')
      .update(token)
      .digest('hex');
  }

}