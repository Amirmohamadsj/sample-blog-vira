import {
  ValidationPipe,
  ClassSerializerInterceptor,
  INestApplication,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseErrorHandlerInterceptor } from 'src/core/exception-handler/database.interceptor';
import { FeaturesModule } from 'src/features/features.module';
import { CredentialsModule } from 'src/infra/credentials/credentials.module';
import { DatabaseModule } from 'src/infra/database/database.module';
import { App } from 'supertest/types';

export async function setup() {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [
      DatabaseModule.forRoot('test'),
      CredentialsModule.forRoot('HS256', 'MOCK'),
      FeaturesModule,
    ],
  }).compile();
  const app: INestApplication<App> = moduleFixture.createNestApplication({
    logger: ['debug', 'verbose', 'error', 'warn'],
  });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.useGlobalInterceptors(new DatabaseErrorHandlerInterceptor());
  return app;
}

export async function exit(app: INestApplication) {
  await app.close();
}
