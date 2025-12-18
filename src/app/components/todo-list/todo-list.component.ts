import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/models/todo';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { TodoService } from 'src/app/services/todo.service';
import { ConfirmComponent } from '../confirm/confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() todoArray!: Array<Itodo>;
  deleteBtnFlag: boolean = false;
  editId!: string;

  constructor(
    private _todoService: TodoService,
    private _snackbarService: SnackbarService,
    private _confirm: MatDialog
  ) {}

  ngOnInit(): void {
    this._todoService.deleteFlag$.subscribe(data => { this.deleteBtnFlag = data })
    this._todoService.editId$.subscribe(data => { this.editId = data })
  }

  onTodoEdit(obj: Itodo) {
    this._todoService.editObj$.next(obj)
    this.deleteBtnFlag = true
    this.editId = obj.id
  }

  onTodoDelete(obj: Itodo) {

    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are you sure to delete todo <strong>${obj.todo}</strong>?`

    this._confirm.open(ConfirmComponent, config).afterClosed().subscribe({
      next: data => {
        if(data){
          this._todoService.deleteTodo(obj).subscribe({
            next: data => { this._snackbarService.showAlert(data.msg) },
            error: err => {}
          })
        }
      },
      error: err => {}
    })
  }

}