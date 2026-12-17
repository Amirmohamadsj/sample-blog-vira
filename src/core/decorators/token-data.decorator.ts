import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { TokenModel } from 'src/infra/credentials/models/token.model';

export const TokenData = createParamDecorator((_, ctx: ExecutionContext) => {
  return ctx.switchToHttp().getRequest<Request & { user: TokenModel }>().user;
});
