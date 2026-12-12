import { Injectable, NotFoundException } from '@nestjs/common';
import { NewTask, sortTasks, Task } from '@sandbox/shared';
import { TasksRepository } from './tasks.repository';

@Injectable()
export class TasksService {
  constructor(private readonly repository: TasksRepository) {}

  list(): Task[] {
    return sortTasks(this.repository.findAll());
  }

  create({ title, priority, dueDate }: NewTask): Task {
    return this.repository.create({ title, priority, dueDate, done: false });
  }

  toggle(id: number): Task {
    const task = this.repository.findById(id);
    if (!task) throw new NotFoundException(`Brak zadania ${id}`);
    return this.repository.update({ ...task, done: !task.done });
  }
}
