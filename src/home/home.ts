import { Component, computed, OnInit, Signal, signal } from '@angular/core';
import { TasksService } from '../services/tasksService';
import { Task } from '../interfaces/tasks-interface';
import { Router } from '@angular/router';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true,
})
export class Home implements OnInit {
  tasks: Signal<Task[]>;
  doneFilter: string = "null";
  isDsc: string = "default";
    
  

  constructor(private tasksService: TasksService,
      private router: Router,
  ) {
    this.tasks = this.tasksService.getTasksSignal();
  }

  ngOnInit() {
    this.tasksService.getTasksDsc("default");
  }

  getTasks() {
    console.log("Fetching tasks with doneFilter:", this.doneFilter, "and isDsc:", this.isDsc);
    if(this.doneFilter !== "null") {
      this.tasksService.getTasks(this.doneFilter, this.isDsc);
    } else {
      this.tasksService.getTasksDsc(this.isDsc);
    }
  }
  createTask() {
    this.router.navigate(['/create']);
  }

  deleteTask(taskId: number) {
    this.tasksService.deleteTask(taskId, this.isDsc, this.doneFilter);
  }

  editTask(taskId: number, isDone: boolean) {
    const task: Task = { 
      id: taskId, 
      done: isDone 
    };
    
    this.tasksService.editTask(task).subscribe(() => {
      this.getTasks();
    });
  }
}
