import { Injectable } from '@nestjs/common';
import { Task } from '@sandbox/shared';
import { TasksRepository } from './tasks.repository';

/** Dane tylko w pamięci: restart API przywraca stan początkowy. */
@Injectable()
export class InMemoryTasksRepository extends TasksRepository {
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

  findAll(): Task[] {
    return this.tasks;
  }

  findById(id: number): Task | undefined {
    return this.tasks.find((t) => t.id === id);
  }

  create(data: Omit<Task, 'id'>): Task {
    const task: Task = { id: this.nextId++, ...data };
    this.tasks.push(task);
    return task;
  }

  update(task: Task): Task {
    const index = this.tasks.findIndex((t) => t.id === task.id);
    this.tasks[index] = task;
    return task;
  }
}
