import { Component } from '@angular/core';
import { Task, Tasks } from '../interfaces/tasks-interface';
import { TasksService } from '../services/tasksService';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-create-task',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-task.html',
  styleUrl: './create-task.css'
})
export class CreateTask {
  form: FormGroup = new FormGroup({
    title: new FormControl("")
  });
  errorMessage: string | null = null;

  constructor(private taskService: TasksService) {
  }

  onSubmit(){
    const task: Task = {
      title: this.form.value.title,
    }
    this.taskService.createTask(task).subscribe({
      next: (createdTask: Task) => {
        this.errorMessage = null;
        console.log('Task created successfully:', createdTask);
        this.form.reset();
      },
      error: (error) => {
        this.errorMessage = error.error.message;
        console.error('Error creating task:', error);
      }
    })
  }
}
