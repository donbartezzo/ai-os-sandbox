import { sortTasks, Task, validateNewTask } from './task';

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

  it('umieszcza zadania bez terminu po otwartych zadaniach z terminem', () => {
    const input = [
      task(1, { dueDate: null }),
      task(2, { dueDate: '2030-02-01' }),
      task(3, { dueDate: null, done: true }),
      task(4),
    ];
    expect(sortTasks(input).map((t) => t.id)).toEqual([4, 2, 1, 3]);
  });
});
