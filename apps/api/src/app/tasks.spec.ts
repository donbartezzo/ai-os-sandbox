import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { readFileSync } from 'fs';
import { join } from 'path';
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

  describe('import', () => {
    const fixture = JSON.parse(
      readFileSync(
        join(__dirname, '../../../../tasks/fixtures/import.json'),
        'utf8',
      ),
    );

    it('zapisuje poprawne pozycje z pliku, a błędne zwraca z numerem', async () => {
      const res = await request(app.getHttpServer())
        .post('/tasks/import')
        .send(fixture)
        .expect(201);
      expect(res.body.imported.map((t: { title: string }) => t.title)).toEqual([
        'Zamówić papier',
        'Przegląd umowy',
      ]);
      expect(res.body.rejected.map((r: { index: number }) => r.index)).toEqual([
        3, 4, 5,
      ]);
      const { body: list } = await request(app.getHttpServer()).get('/tasks');
      expect(list).toHaveLength(1 + res.body.imported.length);
    });

    it('odrzuca dueDate niebędące tekstem i nie psuje listy', async () => {
      const batch = [
        { title: 'ok', priority: 'low', dueDate: '2030-01-01' },
        { title: 'a', priority: 'low', dueDate: ['2030-01-01'] },
        { title: 'b', priority: 'low', dueDate: { toString: 1 } },
        { title: 'c', priority: 'low', dueDate: 20300101 },
        { title: '', priority: 'zły', dueDate: null },
      ];
      const res = await request(app.getHttpServer())
        .post('/tasks/import')
        .send(batch)
        .expect(201);
      expect(res.body.imported.map((t: { title: string }) => t.title)).toEqual([
        'ok',
      ]);
      expect(res.body.rejected).toEqual([
        { index: 2, errors: ['Nieprawidłowy termin'] },
        { index: 3, errors: ['Nieprawidłowy termin'] },
        { index: 4, errors: ['Nieprawidłowy termin'] },
        {
          index: 5,
          errors: ['Tytuł jest wymagany', 'Nieprawidłowy priorytet'],
        },
      ]);
      await request(app.getHttpServer()).get('/tasks').expect(200);
    });

    it('odrzuca więcej niż 100 pozycji i nie-tablicę', async () => {
      const item = { title: 'a', priority: 'low', dueDate: null };
      await request(app.getHttpServer())
        .post('/tasks/import')
        .send(Array(101).fill(item))
        .expect(400);
      await request(app.getHttpServer())
        .post('/tasks/import')
        .send(Array(100).fill(item))
        .expect(201);
      await request(app.getHttpServer())
        .post('/tasks/import')
        .send({})
        .expect(400);
    });
  });
});
