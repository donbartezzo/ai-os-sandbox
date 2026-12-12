import {
  canArchive,
  canToggle,
  sortTasks,
  Task,
  validateNewTask,
  visibleTasks,
} from './task';

const task = (id: number, over: Partial<Task> = {}): Task => ({
  id,
  title: `Zadanie ${id}`,
  priority: 'normal',
  dueDate: '2030-01-01',
  done: false,
  archived: false,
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

describe('canArchive', () => {
  it('pozwala archiwizować tylko zakończone, niezarchiwizowane zadania', () => {
    expect(canArchive(task(1, { done: true }))).toBe(true);
    expect(canArchive(task(2))).toBe(false);
    expect(canArchive(task(3, { done: true, archived: true }))).toBe(false);
  });
});

describe('visibleTasks', () => {
  it('ukrywa archiwum, chyba że je poproszono', () => {
    const input = [task(1), task(2, { done: true, archived: true })];
    expect(visibleTasks(input, false).map((t) => t.id)).toEqual([1]);
    expect(visibleTasks(input, true).map((t) => t.id)).toEqual([1, 2]);
  });
});

describe('canToggle', () => {
  it('blokuje zmianę statusu zarchiwizowanego zadania', () => {
    expect(canToggle(task(1, { done: true }))).toBe(true);
    expect(canToggle(task(2, { done: true, archived: true }))).toBe(false);
  });
});
