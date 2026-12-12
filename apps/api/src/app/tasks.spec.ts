import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from './app.module';

describe('API zadań', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterEach(() => app.close());

  it('dodaje zadanie i zwraca je na liście', async () => {
    const body = { title: 'Nowe', priority: 'high', dueDate: '2029-01-01' };
    await request(app.getHttpServer()).post('/tasks').send(body).expect(201);
    const { body: list } = await request(app.getHttpServer()).get('/tasks');
    expect(list.map((t: { title: string }) => t.title)).toEqual([
      'Nowe',
      'Przykładowe zadanie',
    ]);
  });

  it('odrzuca błędne dane i nieistniejące zadanie', async () => {
    await request(app.getHttpServer()).post('/tasks').send({}).expect(400);
    await request(app.getHttpServer()).patch('/tasks/99/toggle').expect(404);
  });

  it('odrzuca tytuł z samych spacji', async () => {
    await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: '   ', priority: 'normal', dueDate: null })
      .expect(400);
  });

  it('przełącza stan zadania', async () => {
    const res = await request(app.getHttpServer()).patch('/tasks/1/toggle');
    expect(res.body.done).toBe(true);
  });
});
