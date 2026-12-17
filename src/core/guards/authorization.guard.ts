import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  OnModuleInit,
  Scope,
  UnauthorizedException,
} from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { Request } from 'express';
import { CredentialsService } from 'src/infra/credentials/credentials.service';
import { TokenModel } from 'src/infra/credentials/models/token.model';

@Injectable({ scope: Scope.DEFAULT })
export class AuthorizationGuard implements CanActivate, OnModuleInit {
  @Inject(ModuleRef)
  private moduleRef!: ModuleRef;

  private static credentialsService: CredentialsService;

  onModuleInit() {
    if (AuthorizationGuard.credentialsService) return;
    AuthorizationGuard.credentialsService =
      this.moduleRef.get<CredentialsService>(CredentialsService, {
        strict: false,
      });
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<Request & { user: TokenModel }>();

    if (!request.headers.authorization) {
      throw new UnauthorizedException('Authorization token is missing');
    }

    const [prefix, token] = (request.headers.authorization || '')?.split(
      ' ',
    ) as [string, string];

    if (prefix && prefix.toLowerCase() !== 'bearer') {
      throw new UnauthorizedException('Invalid authorization format');
    }

    if (!token) {
      throw new UnauthorizedException('Authorization token is missing');
    }

    try {
      const response = AuthorizationGuard.credentialsService.validate(
        token.trim(),
      );
      request.user = response;
    } catch {
      throw new UnauthorizedException('Authorization is malformed');
    }

    return true;
  }
}
