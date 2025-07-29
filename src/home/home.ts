import { Component, computed, OnInit, Signal, signal } from '@angular/core';
import { TasksService } from '../services/tasksService';
import { Task } from '../interfaces/tasks-interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  tasks: Signal<Task[]>;
    
  

  constructor(private tasksService: TasksService,
      private router: Router,
  ) {
    this.tasks = this.tasksService.getTasksSignal();
  }

  ngOnInit() {
    this.tasksService.getTasks();
  }

  getTasksDone($event: any) {
    const isDone = $event.target.checked;
    if(isDone){
      this.tasksService.getTasksDone(isDone);
      
    } else {
      this.tasksService.getTasks();
    }
  }

  getTasksNotDone($event: any) {
    const isDone = $event.target.value;
    switch (isDone) {
      case 'all':
        this.tasksService.getTasks();
        break;
      case 'on':
        this.tasksService.getTasksDone(true);
        break;
      case 'off':
        this.tasksService.getTasksDone(false);
        break;
    }
  }

  getTasksSortedByTitle(isDsc: boolean) {
    this.tasksService.getTasksSortedByTitle(isDsc);
  }

  createTask() {
    this.router.navigate(['/create']);
  }

  deleteTask(taskId: number) {
    this.tasksService.deleteTask(taskId);
  }

}
