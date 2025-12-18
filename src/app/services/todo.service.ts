import { Injectable } from '@angular/core';
import { Itodo, ItodoRes } from '../models/todo';
import { Observable, Subject, of } from 'rxjs';
import { UuidService } from './uuid.service';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  todoArray: Array<Itodo> = [
    {id: this._uuidService.uuid(), todo: 'HTML'},
    {id: this._uuidService.uuid(), todo: 'CSS'},
    {id: this._uuidService.uuid(), todo: 'JS'},
    {id: this._uuidService.uuid(), todo: 'TS'},
    {id: this._uuidService.uuid(), todo: 'Angular'}
  ];

  editObj$: Subject<Itodo> = new Subject();
  deleteFlag$: Subject<boolean> = new Subject();
  editId$: Subject<string> = new Subject();

  constructor(
    private _uuidService: UuidService
  ) {}

  fetchAllTodos(): Observable<Array<Itodo>> {
    return of(this.todoArray)
  }

  postTodo(obj: Itodo): Observable<ItodoRes> {
    this.todoArray.push(obj)
    return of({
      data: obj,
      msg: `Todo with id ${obj.id} added successfully!`
    })
  }

  patchTodo(obj: Itodo): Observable<ItodoRes> {
    let ind = this.todoArray.findIndex(ele => ele.id === obj.id)
    this.todoArray[ind] = obj
    return of({
      data: obj,
      msg: `Todo with id ${obj.id} updated successfully!`
    })
  }

  deleteTodo(obj: Itodo): Observable<ItodoRes> {
    let ind = this.todoArray.findIndex(ele => ele.id === obj.id)
    this.todoArray.splice(ind, 1)
    return of({
      data: obj,
      msg: `Todo with id ${obj.id} deleted successfully!`
    })
  }

}