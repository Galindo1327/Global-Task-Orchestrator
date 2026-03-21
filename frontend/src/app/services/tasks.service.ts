import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, EMPTY } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { CreateTaskPayload, Task, TaskStatus } from '../models/task.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private readonly http = inject(HttpClient);
  // Base endpoint for local proxy (dev) or absolute API host (prod).
  private readonly apiUrl = `${environment.apiBaseUrl}/tasks`;

  // Local state container for task list.
  private readonly tasksSubject = new BehaviorSubject<Task[]>([]);
  // Emits loading state for list operations.
  private readonly isLoadingSubject = new BehaviorSubject<boolean>(false);
  // Emits latest user-facing API error.
  private readonly errorSubject = new BehaviorSubject<string | null>(null);

  // Read-only streams consumed by UI components.
  readonly tasks$ = this.tasksSubject.asObservable();
  readonly isLoading$ = this.isLoadingSubject.asObservable();
  readonly error$ = this.errorSubject.asObservable();

  // Fetches tasks from backend and updates local observable state.
  loadTasks(): void {
    this.isLoadingSubject.next(true);
    this.errorSubject.next(null);

    this.http
      .get<Task[]>(this.apiUrl)
      .pipe(
        tap((tasks) => {
          this.tasksSubject.next(tasks);
          this.isLoadingSubject.next(false);
        }),
        catchError((error) => {
          this.errorSubject.next(error?.error?.message || 'No se pudieron cargar las tareas.');
          this.isLoadingSubject.next(false);
          return EMPTY;
        }),
      )
      .subscribe();
  }

  // Creates a new task and prepends it to the current in-memory list.
  createTask(payload: CreateTaskPayload): Observable<Task> {
    this.errorSubject.next(null);

    return this.http.post<Task>(this.apiUrl, { task: payload }).pipe(
      tap((createdTask) => {
        this.tasksSubject.next([createdTask, ...this.tasksSubject.value]);
      }),
      catchError((error) => {
        const backendErrors = error?.error?.errors;
        const message = Array.isArray(backendErrors)
          ? backendErrors.join(' ')
          : 'No se pudo crear la tarea, ya que está duplicada.';
        this.errorSubject.next(message);
        return EMPTY;
      }),
    );
  }

  // Updates task status in backend and syncs the updated task locally.
  updateTaskStatus(taskId: string, status: TaskStatus): Observable<Task> {
    this.errorSubject.next(null);

    return this.http.patch<Task>(`${this.apiUrl}/${taskId}`, { task: { status } }).pipe(
      tap((updatedTask) => {
        const updatedTasks = this.tasksSubject.value.map((task) =>
          task.id === updatedTask.id ? updatedTask : task,
        );
        this.tasksSubject.next(updatedTasks);
      }),
      catchError((error) => {
        const backendErrors = error?.error?.errors;
        const message = Array.isArray(backendErrors)
          ? backendErrors.join(' ')
          : error?.error?.message || 'No se pudo actualizar el estado de la tarea.';
        this.errorSubject.next(message);
        return EMPTY;
      }),
    );
  }
}
