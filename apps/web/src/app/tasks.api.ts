import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { DeleteCompletedResult, NewTask, Task } from '@sandbox/shared';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TasksApi {
  private readonly http = inject(HttpClient);

  list(): Observable<Task[]> {
    return this.http.get<Task[]>('/api/tasks');
  }

  create(task: NewTask): Observable<Task> {
    return this.http.post<Task>('/api/tasks', task);
  }

  deleteCompleted(ids: number[]): Observable<DeleteCompletedResult> {
    return this.http.post<DeleteCompletedResult>(
      '/api/tasks/delete-completed',
      {
        ids,
      },
    );
  }

  toggle(id: number): Observable<Task> {
    return this.http.patch<Task>(`/api/tasks/${id}/toggle`, {});
  }
}
