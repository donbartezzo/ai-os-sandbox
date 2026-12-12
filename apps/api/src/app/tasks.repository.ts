import { Task } from '@sandbox/shared';

/** Dostęp do danych zadań. Logika biznesowa zależy tylko od tego kontraktu. */
export abstract class TasksRepository {
  abstract findAll(): Task[];
  abstract findById(id: number): Task | undefined;
  abstract create(data: Omit<Task, 'id'>): Task;
  abstract update(task: Task): Task;
}
