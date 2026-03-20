import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule, Validators, NonNullableFormBuilder } from '@angular/forms';
import { CreateTaskPayload, Task, TaskStatus } from './models/task.model';
import { TasksService } from './services/tasks.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  // Stores which task card is currently expanded in the UI.
  selectedTaskId: string | null = null;

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly tasksService = inject(TasksService);

  readonly tasks$ = this.tasksService.tasks$;
  readonly isLoading$ = this.tasksService.isLoading$;
  readonly error$ = this.tasksService.error$;

  // Main reactive form used to create a new task.
  readonly taskForm = this.fb.group({
    title: this.fb.control('', [Validators.required, Validators.maxLength(120)]),
    description: this.fb.control('', [Validators.required, Validators.maxLength(300)]),
    status: this.fb.control<'pending' | 'completed'>('pending'),
  });

  // Loads tasks once when the component initializes.
  ngOnInit(): void {
    this.tasksService.loadTasks();
  }

  // Validates and submits the create-task form.
  submitTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const payload: CreateTaskPayload = this.taskForm.getRawValue();

    this.tasksService.createTask(payload).subscribe({
      next: () => {
        this.taskForm.reset({ title: '', description: '', status: 'pending' });
      },
    });
  }

  // Opens/closes quick actions for a specific task row.
  toggleTaskActions(taskId: string): void {
    this.selectedTaskId = this.selectedTaskId === taskId ? null : taskId;
  }

  // Sends a status update to backend and updates UI selection state.
  changeTaskStatus(task: Task, status: TaskStatus): void {
    if (task.status === status) {
      this.selectedTaskId = null;
      return;
    }

    this.tasksService.updateTaskStatus(task.id, status).subscribe({
      next: () => {
        this.selectedTaskId = null;
      },
    });
  }

  // Helper for templates to know whether a task is selected.
  isTaskSelected(taskId: string): boolean {
    return this.selectedTaskId === taskId;
  }

  // Improves rendering performance by tracking items by id.
  trackByTaskId(_: number, task: { id: string }): string {
    return task.id;
  }
}
