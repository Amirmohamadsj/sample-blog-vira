import { Inject, Injectable } from '@nestjs/common';
import { TokenModel } from './models/token.model';
import { sign, verify, Algorithm } from 'jsonwebtoken';

@Injectable()
export class CredentialsService {
  @Inject('JWT_CONFIG')
  private readonly jwtConfig!: { algorithm: Algorithm; key: string | Buffer };

  generateToken(token: TokenModel) {
    const now = new Date();
    now.setHours(now.getHours() + 3);
    return sign(token.toPayload(), this.jwtConfig.key, {
      algorithm: this.jwtConfig.algorithm,
      expiresIn: '15m',
    });
  }

  validate(token: string): TokenModel {
    const response = verify(token, this.jwtConfig.key, {
      algorithms: [this.jwtConfig.algorithm],
    });
    return TokenModel.create(response as TokenModel);
  }
}
