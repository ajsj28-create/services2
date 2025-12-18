import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/models/todo';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { TodoService } from 'src/app/services/todo.service';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  @ViewChild('todoForm') todoForm!: NgForm;
  isEditMode: boolean = false;
  editObj!: Itodo; 

  constructor(
    private _uuidService: UuidService,
    private _snackbarService: SnackbarService,
    private _todoService: TodoService
  ) {}

  ngOnInit(): void {
    this._todoService.editObj$.subscribe({
      next: data => {
        this.todoForm.form.patchValue(data)
        this.isEditMode = true
        this.editObj = data
      },
      error: err => {}
    })
  }

  onTodoAdd() {
    if(this.todoForm.valid){
      let obj = {...this.todoForm.value, id: this._uuidService.uuid()}
      this.todoForm.resetForm()
      this._todoService.postTodo(obj).subscribe({
        next: data => { this._snackbarService.showAlert(data.msg) },
        error: err => {}
      })
    }else{
      this._snackbarService.showAlert(`Invalid Form`)
    }
  }

  onTodoUpdate() {
    if(this.todoForm.valid){
      let obj = {...this.todoForm.value, id: this.editObj.id}
      this.todoForm.resetForm()
      this._todoService.patchTodo(obj).subscribe({
        next: data => { this._snackbarService.showAlert(data.msg) },
        error: err => {}
      })
      this.isEditMode = false
      this._todoService.deleteFlag$.next(false)
      this._todoService.editId$.next('')
    }else{
      this._snackbarService.showAlert(`Invalid Form`)
    }    
  }

  onCancel() {
    this.todoForm.resetForm()
    this.isEditMode = false
    this._todoService.deleteFlag$.next(false)
    this._todoService.editId$.next('')
  }

}
