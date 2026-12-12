import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { NewTask, Task } from '@sandbox/shared';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TasksApi {
  private readonly http = inject(HttpClient);

  list(includeArchived = false): Observable<Task[]> {
    return this.http.get<Task[]>('/api/tasks', {
      params: includeArchived ? { archived: 'true' } : {},
    });
  }

  create(task: NewTask): Observable<Task> {
    return this.http.post<Task>('/api/tasks', task);
  }

  toggle(id: number): Observable<Task> {
    return this.http.patch<Task>(`/api/tasks/${id}/toggle`, {});
  }

  archive(id: number): Observable<Task> {
    return this.http.patch<Task>(`/api/tasks/${id}/archive`, {});
  }

  unarchive(id: number): Observable<Task> {
    return this.http.patch<Task>(`/api/tasks/${id}/unarchive`, {});
  }
}
