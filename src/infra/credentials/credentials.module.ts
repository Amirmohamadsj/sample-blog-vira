import { DynamicModule } from '@nestjs/common';
import type { Algorithm } from 'jsonwebtoken';
import { CredentialsService } from './credentials.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PasswordService } from './password.service';

export class CredentialsModule {
  static forRootAsync(): DynamicModule {
    return {
      module: CredentialsModule,
      imports:[ConfigModule],
      global: true,
      providers: [
        {
          provide: 'JWT_CONFIG',
          inject : [ConfigService],
          useFactory : (configService : ConfigService) => {
            const algorithm = configService.getOrThrow<string>('JWT_ALGORITHM');
            const key = configService.getOrThrow<string>('JWT_SECRET');

            if(algorithm !== 'HS256'){
              throw new Error('Unsupported JWT algorithm');
            }

            if(!key.trim()){
              throw new Error('JWT_SECRET cannot be empty');
            }

            return {algorithm,key}
          }
        },
      ],
      exports: ['JWT_CONFIG'],
    };
  }

  static forFeature(): DynamicModule {
    return {
      module: CredentialsModule,
      providers: [CredentialsService,PasswordService],
      exports: [CredentialsService,PasswordService],
    };
  }
}
