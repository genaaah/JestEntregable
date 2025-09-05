import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('NotebooksController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/notebooks (POST)', async () => {
    const res = await request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'E2E Test', content: 'From e2e' })
      .expect(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('E2E Test');
  });

  it('/notebooks (GET)', async () => {
    const res = await request(app.getHttpServer())
      .get('/notebooks')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

