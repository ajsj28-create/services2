import { Injectable } from '@angular/core';
import { Istudent } from '../models/student';
import { Subject, of } from 'rxjs';
import { UuidService } from './uuid.service';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  studentArray: Array<Istudent> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      contact: '8231231230',
      email: 'jd@gmail.com',
      isActive: 'Yes',
      id: this._uuidService.uuid()
    },
    {
      fname: 'May',
      lname: 'Doe',
      contact: '9564564560',
      email: 'md@gmail.com',
      isActive: 'No',
      id: this._uuidService.uuid()
    },
    {
      fname: 'June',
      lname: 'Doe',
      contact: '7564564560',
      email: 'jd@gmail.com',
      isActive: 'Yes',
      id: this._uuidService.uuid()
    }
  ];

  editObj$: Subject<Istudent> = new Subject();
  deleteFlag$: Subject<boolean> = new Subject();
  editId$: Subject<string> = new Subject();

  constructor(
    private _uuidService: UuidService
  ) {}

  fetchAllStudent() {
    return of(this.studentArray)
  }

  postStudent(obj: Istudent) {
    this.studentArray.push(obj)
    return of({
      data: obj,
      msg: `Student with id ${obj.id} is added successfully!`
    })
  }

  patchStudent(obj: Istudent) {
    let ind = this.studentArray.findIndex(ele => ele.id === obj.id)
    this.studentArray[ind] = obj
    return of({
      data: obj,
      msg: `Student with id ${obj.id} is updated successfully!`
    })
  }

  deleteStudent(obj: Istudent) {
    let ind = this.studentArray.findIndex(ele => ele.id === obj.id)
    this.studentArray.splice(ind, 1)
    return of({
      data: obj,
      msg: `Student with id ${obj.id} is deleted successfully!`
    })
  }

}