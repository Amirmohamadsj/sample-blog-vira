import { applyDecorators, UseGuards } from '@nestjs/common';
import { AuthorizationGuard } from '../guards/authorization.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

export const Protected = () =>
  applyDecorators(UseGuards(AuthorizationGuard), ApiBearerAuth('bearer'));
