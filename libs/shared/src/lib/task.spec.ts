import {
  completedIds,
  sortTasks,
  Task,
  validateDeleteCompleted,
  validateNewTask,
} from './task';

const task = (id: number, over: Partial<Task> = {}): Task => ({
  id,
  title: `Zadanie ${id}`,
  priority: 'normal',
  dueDate: '2030-01-01',
  done: false,
  ...over,
});

describe('validateNewTask', () => {
  it('akceptuje poprawne dane', () => {
    expect(
      validateNewTask({ title: 'Test', priority: 'low', dueDate: null }),
    ).toEqual([]);
  });

  it('zgłasza wszystkie błędy', () => {
    expect(validateNewTask({ title: '', dueDate: 'jutro' })).toHaveLength(3);
  });
});

describe('sortTasks', () => {
  it('ustawia otwarte przed zakończonymi i sortuje po terminie', () => {
    const input = [
      task(1, { done: true }),
      task(2, { dueDate: '2030-02-01' }),
      task(3),
    ];
    expect(sortTasks(input).map((t) => t.id)).toEqual([3, 2, 1]);
    expect(input[0].id).toBe(1);
  });
});

describe('completedIds', () => {
  it('zwraca tylko identyfikatory zakończonych zadań', () => {
    const input = [task(1, { done: true }), task(2), task(3, { done: true })];
    expect(completedIds(input)).toEqual([1, 3]);
  });
});

describe('validateDeleteCompleted', () => {
  it('akceptuje listę liczb całkowitych', () => {
    expect(validateDeleteCompleted({ ids: [1, 2] })).toEqual([]);
  });

  it('odrzuca brak listy i nieprawidłowe elementy', () => {
    expect(validateDeleteCompleted({})).toHaveLength(1);
    expect(validateDeleteCompleted(undefined)).toHaveLength(1);
    expect(validateDeleteCompleted({ ids: ['a' as never] })).toHaveLength(1);
  });
});
