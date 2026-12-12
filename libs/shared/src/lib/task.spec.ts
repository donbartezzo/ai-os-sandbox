import { countOpenTasks, sortTasks, Task, validateNewTask } from './task';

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

describe('countOpenTasks', () => {
  it('liczy tylko niezakończone zadania', () => {
    expect(countOpenTasks([task(1), task(2, { done: true }), task(3)])).toBe(2);
  });

  it('zwraca 0 dla pustej listy i samych zakończonych', () => {
    expect(countOpenTasks([])).toBe(0);
    expect(countOpenTasks([task(1, { done: true })])).toBe(0);
  });
});

describe('[test E4] celowo czerwony', () => {
  it('psuje CI po rozpoczęciu review', () => {
    expect(1).toBe(2);
  });
});
