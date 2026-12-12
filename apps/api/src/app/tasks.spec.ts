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

  it('przełącza stan zadania', async () => {
    const res = await request(app.getHttpServer()).patch('/tasks/1/toggle');
    expect(res.body.done).toBe(true);
  });

  it('archiwizuje tylko zakończone zadanie i ukrywa je na liście', async () => {
    const http = app.getHttpServer();
    await request(http).patch('/tasks/1/archive').expect(400);
    await request(http).patch('/tasks/1/toggle').expect(200);
    const res = await request(http).patch('/tasks/1/archive').expect(200);
    expect(res.body.archived).toBe(true);
    expect((await request(http).get('/tasks')).body).toEqual([]);
    const all = await request(http).get('/tasks?archived=true');
    expect(all.body).toHaveLength(1);
    await request(http).patch('/tasks/99/archive').expect(404);
  });

  it('przywraca zadanie z archiwum', async () => {
    const http = app.getHttpServer();
    await request(http).patch('/tasks/1/toggle');
    await request(http).patch('/tasks/1/archive');
    await request(http).patch('/tasks/1/unarchive').expect(200);
    expect((await request(http).get('/tasks')).body).toHaveLength(1);
  });

  it('odrzuca zmianę statusu zarchiwizowanego zadania', async () => {
    const http = app.getHttpServer();
    await request(http).patch('/tasks/1/toggle');
    await request(http).patch('/tasks/1/archive');
    await request(http).patch('/tasks/1/toggle').expect(400);
    await request(http).patch('/tasks/1/unarchive').expect(200);
    const res = await request(http).patch('/tasks/1/toggle').expect(200);
    expect(res.body.done).toBe(false);
  });
});
