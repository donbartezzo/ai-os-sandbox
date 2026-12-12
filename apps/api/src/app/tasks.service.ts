import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  canArchive,
  canToggle,
  NewTask,
  sortTasks,
  Task,
  visibleTasks,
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
      archived: false,
    },
  ];
  private nextId = 2;

  list(includeArchived = false): Task[] {
    return sortTasks(visibleTasks(this.tasks, includeArchived));
  }

  create({ title, priority, dueDate }: NewTask): Task {
    const task: Task = {
      id: this.nextId++,
      title,
      priority,
      dueDate,
      done: false,
      archived: false,
    };
    this.tasks.push(task);
    return task;
  }

  toggle(id: number): Task {
    const task = this.find(id);
    if (!canToggle(task)) {
      throw new BadRequestException(
        'Zarchiwizowane zadanie trzeba najpierw przywrócić',
      );
    }
    task.done = !task.done;
    return task;
  }

  archive(id: number): Task {
    const task = this.find(id);
    if (!canArchive(task)) {
      throw new BadRequestException(
        'Archiwizować można tylko zakończone zadania',
      );
    }
    task.archived = true;
    return task;
  }

  unarchive(id: number): Task {
    const task = this.find(id);
    task.archived = false;
    return task;
  }

  private find(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException(`Brak zadania ${id}`);
    return task;
  }
}
