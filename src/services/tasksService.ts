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

  getTasks(doneFilter: string, isDsc: string): void{
      this.http.get<Tasks>(TasksService.API_URL + "?isDone=" + doneFilter + "&isDsc=" + isDsc).subscribe((tasks) => {
          this.tasks.set(tasks.tasks);
      });
  }

    getTasksDsc(isDsc: string): void{
        this.http.get<Tasks>(TasksService.API_URL + "?isDsc=" + isDsc).subscribe((tasks) => {
            this.tasks.set(tasks.tasks);
        });
    }

  createTask(task: Task): Observable<Task> {
      return this.http.post<Task>(TasksService.API_URL, task);
  }

  getTasksSignal(): Signal<Task[]> {
      return this.tasks;
  }

  deleteTask(taskId: number, isDsc: string, doneFilter: string): void {
      this.http.delete(TasksService.API_URL + "/" + taskId).subscribe(() => {
        if(doneFilter !== "null") {
          this.getTasks(doneFilter, isDsc);
        } else {
          this.getTasksDsc(isDsc);
        }
      });
  }

  editTask(task: Task): Observable<Task> {
      return this.http.put<Task>(TasksService.API_URL + "/" + task.id, task);
  }

}