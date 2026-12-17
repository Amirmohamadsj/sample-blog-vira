import { INestApplication } from '@nestjs/common';
import { App } from 'supertest/types';
import request from 'supertest';

async function createUser(app: INestApplication<App>) {
  const body = {
    password: '12345678',
    email: 'supo.amirkhalili@gmail.com',
    name: 'Amir',
    age: 23,
  };

  const response = await request(app.getHttpServer())
    .post('/auth/sign-up')
    .send(body);

  return {
    token: (response.body as { token?: string }).token || null,
    status: response.status,
  };
}

async function loginUser(app: INestApplication<App>) {
  const body = {
    password: '12345678',
    email: 'supo.amirkhalili@gmail.com',
  };
  const response = await request(app.getHttpServer())
    .post('/auth/sign-in')
    .send(body);
  return {
    token: (response.body as { token?: string }).token || null,
    status: response.status,
  };
}

export async function authorizeUser(app: INestApplication<App>) {
  const user = await loginUser(app);
  let token: string = user.token || '';
  if (![201, 200].includes(user.status)) {
    const newUser = await createUser(app);
    if (![201, 200].includes(newUser.status)) {
      throw new Error(
        `Failed to authorize user, status: ${newUser.status}, token: ${newUser.token}`,
      );
    }
    token = newUser.token || '';
  }
  return token;
}
