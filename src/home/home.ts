import { Component, OnInit, Signal, signal } from '@angular/core';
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

  getTasksDone(isDone: boolean) {
    this.tasksService.getTasksDone(isDone);
  }

  getTasksSortedByTitle(isDsc: boolean) {
    this.tasksService.getTasksSortedByTitle(isDsc);
  }

  createTask() {
    this.router.navigate(['/create']);
  }

}
