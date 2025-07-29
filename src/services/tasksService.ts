import { HttpClient } from '@angular/common/http';
import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { Task, Tasks } from '../interfaces/tasks-interface';

@Injectable({
  providedIn: 'root',
})
export class TasksService {

  private static readonly API_URL = 'http://localhost:8090/api/tasks';
  private tasks: WritableSignal<Task[]> = signal<Task[]>([]);

  constructor(private http: HttpClient) { }

  getTasks(): void{
      this.http.get<Tasks>(TasksService.API_URL).subscribe((tasks) => {
          this.tasks.set(tasks.tasks);
      });
  }

  getTasksDone(isDone: boolean): void {
      this.http.get<Tasks>(TasksService.API_URL + "?isDone=" + isDone).subscribe((tasks) => {
          this.tasks.set(tasks.tasks);
      });
  }

  getTasksSortedByTitle(isDsc: boolean): void {
    this.http.get<Tasks>(TasksService.API_URL + "/title?isDsc=" + isDsc).subscribe((tasks) => {
        this.tasks.set(tasks.tasks);
    });
  }

  createTask(task: Task): Observable<Task> {
      return this.http.post<Task>(TasksService.API_URL, task);
  }

  getTasksSignal(): Signal<Task[]> {
      return this.tasks;
  }

  deleteTask(taskId: number): void {
      this.http.delete(TasksService.API_URL + "/" + taskId).subscribe(() => {
          this.getTasks();
      });
  }

}