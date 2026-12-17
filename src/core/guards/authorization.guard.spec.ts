import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { randomUUID } from 'crypto';
import { CredentialsModule } from 'src/infra/credentials/credentials.module';
import { CredentialsService } from 'src/infra/credentials/credentials.service';
import { TokenModel } from 'src/infra/credentials/models/token.model';
import { AuthorizationGuard } from './authorization.guard';

describe('Authorization guard', () => {
  let guard: AuthorizationGuard;
  let credentialService: CredentialsService;
  let context: ExecutionContext;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        CredentialsModule.forRoot('HS256', 'TEST'),
        CredentialsModule.forFeature(),
      ],
      controllers: [],
      providers: [AuthorizationGuard],
    }).compile();
    const authGuard = module.get<AuthorizationGuard>(AuthorizationGuard);
    authGuard.onModuleInit();
    guard = authGuard;
    credentialService = module.get<CredentialsService>(CredentialsService);

    const token = TokenModel.fromUserEntity({
      age: 23,
      createdAt: new Date(),
      deletedAt: null,
      updatedAt: null,
      email: 'fake@mail.com',
      id: randomUUID(),
      name: 'Mamad',
      password: '12345678',
    });
    context = {
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue({
          headers: {
            authorization: 'Bearer ' + credentialService.generateToken(token),
          },
        }),
      }),
      getHandler: jest.fn(),
      getClass: jest.fn(),
    } as unknown as ExecutionContext;
  });

  it('Should be defined', () => {
    expect(guard).toBeDefined();
  });

  it('Should resolve true', () => {
    const response = guard.canActivate(context);
    expect(response).toBe(true);
  });

  it('Should throw malformed', () => {
    context.switchToHttp().getRequest = jest.fn().mockReturnValue({
      headers: {
        authorization: 'Bearer ' + 'Fucking-fake-token',
      },
    });
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(context)).toThrow(
      'Authorization is malformed',
    );
  });

  it('Should throw missing', () => {
    context.switchToHttp().getRequest = jest.fn().mockReturnValue({
      headers: {
        authorization: undefined,
      },
    });
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(context)).toThrow(
      'Authorization token is missing',
    );
  });

  it('Should throw invalid format', () => {
    context.switchToHttp().getRequest = jest.fn().mockReturnValue({
      headers: {
        authorization: 'Fearer ' + 'Fucking-fake-token',
      },
    });
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(context)).toThrow(
      'Invalid authorization format',
    );
  });

  it('Should throw without space', () => {
    context.switchToHttp().getRequest = jest.fn().mockReturnValue({
      headers: {
        authorization: 'Fearer' + 'Fucking-fake-token',
      },
    });
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(context)).toThrow(
      'Invalid authorization format',
    );
  });

  it('Should set user', () => {
    const response = guard.canActivate(context);
    expect(response).toBe(true);
    expect(context.switchToHttp().getRequest().user).toBeDefined();
    expect(context.switchToHttp().getRequest().user).toBeInstanceOf(TokenModel);
    expect(context.switchToHttp().getRequest().user.email).toBe(
      'fake@mail.com',
    );
  });
});
