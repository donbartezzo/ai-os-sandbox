import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  canArchive,
  canToggle,
  NewTask,
  PRIORITIES,
  Priority,
  Task,
  validateNewTask,
} from '@sandbox/shared';
import { Observable } from 'rxjs';
import { TasksApi } from './tasks.api';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly api = inject(TasksApi);

  protected readonly priorities = PRIORITIES;
  protected readonly labels: Record<Priority, string> = {
    low: 'niski',
    normal: 'normalny',
    high: 'wysoki',
  };
  protected readonly tasks = signal<Task[]>([]);
  protected readonly errors = signal<string[]>([]);
  protected readonly title = signal('');
  protected readonly priority = signal<Priority>('normal');
  protected readonly dueDate = signal('');
  protected readonly showArchived = signal(false);
  protected readonly canArchive = canArchive;
  protected readonly canToggle = canToggle;

  ngOnInit(): void {
    this.reload();
  }

  protected add(): void {
    const task: NewTask = {
      title: this.title(),
      priority: this.priority(),
      dueDate: this.dueDate() || null,
    };
    const errors = validateNewTask(task);
    this.errors.set(errors);
    if (errors.length) return;
    this.run(this.api.create(task), () => this.title.set(''));
  }

  protected toggle(task: Task): void {
    this.run(this.api.toggle(task.id));
  }

  protected archive(task: Task): void {
    this.run(this.api.archive(task.id));
  }

  protected unarchive(task: Task): void {
    this.run(this.api.unarchive(task.id));
  }

  protected setShowArchived(value: boolean): void {
    this.showArchived.set(value);
    this.reload();
  }

  private run(action: Observable<Task>, done?: () => void): void {
    action.subscribe({
      next: () => {
        done?.();
        this.reload();
      },
      error: () => this.errors.set(['Nie udało się zapisać zmian']),
    });
  }

  private reload(): void {
    this.api.list(this.showArchived()).subscribe({
      next: (tasks) => this.tasks.set(tasks),
      error: () => this.errors.set(['Nie udało się pobrać zadań']),
    });
  }
}
