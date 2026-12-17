import { INestApplication, RequestMethod } from '@nestjs/common';
import { setup, exit } from './__util/setup';
import request from 'supertest';
import { App } from 'supertest/types';
import { authorizeUser } from './__util/authorization';

describe('PostController (e2e)', () => {
  let app: INestApplication<App>;
  let token: string = '';
  beforeAll(async () => {
    app = await setup();
    await app.init();
    token = await authorizeUser(app);
  });
  afterAll(() => exit(app));

  const getHttp = (method: RequestMethod, path: string) => {
    switch (method) {
      case RequestMethod.GET:
        return request(app.getHttpServer())
          .get(path)
          .set('Authorization', `Bearer ${token}`);
      case RequestMethod.POST:
        return request(app.getHttpServer())
          .post(path)
          .set('Authorization', `Bearer ${token}`);
      case RequestMethod.PATCH:
        return request(app.getHttpServer())
          .patch(path)
          .set('Authorization', `Bearer ${token}`);
      case RequestMethod.DELETE:
        return request(app.getHttpServer())
          .delete(path)
          .set('Authorization', `Bearer ${token}`);
      default:
        throw new Error(`Unsupported method: ${method}`);
    }
  };

  describe('POST /posts', () => {
    it('Should not create without required fields', async () => {
      let response = await getHttp(RequestMethod.POST, '/posts').send({
        title: '',
      });
      expect(response.status).toBe(400);
      response = await getHttp(RequestMethod.POST, '/posts').send({
        summary: '',
      });
      expect(response.status).toBe(400);
    });

    it('Should not create with exceeded data', async () => {
      const response = await getHttp(RequestMethod.POST, '/posts').send({
        title: 'Hello'.repeat(129),
        summary: 'A'.repeat(256),
      });
      expect(response.status).toBe(400);
    });

    it('Should not create a without authorization', async () => {
      const response = await request(app.getHttpServer()).post('/posts').send({
        title: 'Hello',
        summary: 'Fuck it',
      });
      expect(response.status).toBe(401);
    });

    it('Should create a with valid data', async () => {
      const response = await getHttp(RequestMethod.POST, '/posts').send({
        title: 'Hello',
        summary: 'Fuck it',
      });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('title', 'Hello');
      expect(response.body).toHaveProperty('summary', 'Fuck it');
    });
  });
});
