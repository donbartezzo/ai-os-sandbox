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

  it('usuwa tylko zakończone zadania ze wskazanej listy', async () => {
    const http = app.getHttpServer();
    await request(http)
      .post('/tasks')
      .send({ title: 'B', priority: 'low', dueDate: null });
    await request(http).patch('/tasks/1/toggle'); // 1 zakończone
    // zadanie 2 jest otwarte, mimo że jest na liście
    const res = await request(http)
      .post('/tasks/delete-completed')
      .send({ ids: [1, 2] })
      .expect(200);
    expect(res.body).toEqual({ deleted: 1 });
    const { body: list } = await request(http).get('/tasks');
    expect(list.map((t: { id: number }) => t.id)).toEqual([2]);
    await request(http).post('/tasks/delete-completed').send({}).expect(400);
  });

  it('nie usuwa zadania, które zostało ponownie otwarte', async () => {
    const http = app.getHttpServer();
    await request(http).patch('/tasks/1/toggle');
    await request(http).patch('/tasks/1/toggle'); // znów otwarte
    const res = await request(http)
      .post('/tasks/delete-completed')
      .send({ ids: [1] });
    expect(res.body).toEqual({ deleted: 0 });
  });
});
