import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { NewTask, Priority, Task } from '@sandbox/shared';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TasksApi {
  private readonly http = inject(HttpClient);

  list(priority?: Priority): Observable<Task[]> {
    const params: Record<string, string> = priority ? { priority } : {};
    return this.http.get<Task[]>('/api/tasks', { params });
  }

  create(task: NewTask): Observable<Task> {
    return this.http.post<Task>('/api/tasks', task);
  }

  toggle(id: number): Observable<Task> {
    return this.http.patch<Task>(`/api/tasks/${id}/toggle`, {});
  }
}
