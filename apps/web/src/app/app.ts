import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  completedIds,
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

  protected readonly completedCount = computed(
    () => completedIds(this.tasks()).length,
  );
  /** Identyfikatory pokazane użytkownikowi w oknie potwierdzenia. */
  protected readonly pendingDelete = signal<number[] | null>(null);

  protected askDelete(): void {
    this.pendingDelete.set(completedIds(this.tasks()));
  }

  protected cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  protected confirmDelete(): void {
    const ids = this.pendingDelete();
    if (!ids) return;
    this.api.deleteCompleted(ids).subscribe({
      next: () => {
        this.pendingDelete.set(null);
        this.reload();
      },
      error: () => this.errors.set(['Nie udało się usunąć zadań']),
    });
  }

  protected toggle(task: Task): void {
    this.run(this.api.toggle(task.id));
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
    this.api.list().subscribe({
      next: (tasks) => this.tasks.set(tasks),
      error: () => this.errors.set(['Nie udało się pobrać zadań']),
    });
  }
}
