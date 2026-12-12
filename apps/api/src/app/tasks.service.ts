import { Injectable, NotFoundException } from '@nestjs/common';
import {
  ImportResult,
  NewTask,
  sortTasks,
  Task,
  validateImportItem,
} from '@sandbox/shared';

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

  import(items: unknown[]): ImportResult {
    const result: ImportResult = { imported: [], rejected: [] };
    items.forEach((item, i) => {
      const errors = validateImportItem(item);
      if (errors.length) {
        result.rejected.push({ index: i + 1, errors });
        return;
      }
      const { title, priority, dueDate } = item as NewTask;
      result.imported.push(this.create({ title, priority, dueDate }));
    });
    return result;
  }

  toggle(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException(`Brak zadania ${id}`);
    task.done = !task.done;
    return task;
  }
}
