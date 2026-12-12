import { Injectable, NotFoundException } from '@nestjs/common';
import { NewTask, sortTasks, Task } from '@sandbox/shared';

/** Dane tylko w pamięci: restart API przywraca stan początkowy. */
@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Przykładowe zadanie',
      priority: 'normal',
      dueDate: '2030-01-15',
      done: false,
    },
  ];
  private nextId = 2;

  list(): Task[] {
    return sortTasks(this.tasks);
  }

  create({ title, priority, dueDate }: NewTask): Task {
    const task: Task = {
      id: this.nextId++,
      title,
      priority,
      dueDate,
      done: false,
    };
    this.tasks.push(task);
    return task;
  }

  /** Usuwa tylko wskazane zadania, które nadal są zakończone. Zwraca liczbę usuniętych. */
  deleteCompleted(ids: readonly number[]): number {
    const before = this.tasks.length;
    this.tasks = this.tasks.filter((t) => !(t.done && ids.includes(t.id)));
    return before - this.tasks.length;
  }

  toggle(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException(`Brak zadania ${id}`);
    task.done = !task.done;
    return task;
  }
}
