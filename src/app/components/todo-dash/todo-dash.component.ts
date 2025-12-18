import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/models/todo';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo-dash',
  templateUrl: './todo-dash.component.html',
  styleUrls: ['./todo-dash.component.scss']
})
export class TodoDashComponent implements OnInit {

  todoArray: Array<Itodo> = [];

  constructor(
    private _todoService: TodoService
  ) {}

  ngOnInit(): void {
    this._todoService.fetchAllTodos().subscribe({
      next: data => { this.todoArray = data },
      error: err => {}
    })
  }

}
