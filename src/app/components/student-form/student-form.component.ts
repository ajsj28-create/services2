import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/models/student';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { StudentService } from 'src/app/services/student.service';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  @ViewChild('studentForm') studentForm!: NgForm;
  isEditMode: boolean = false;
  editObj!: Istudent;

  constructor(
    private _uuidService: UuidService,
    private _studentService: StudentService,
    private _snackbarService: SnackbarService,
  ) {}

  ngOnInit(): void {
    this._studentService.editObj$.subscribe({
      next: data => {
        this.studentForm.form.patchValue(data)
        this.editObj = data
        this.isEditMode = true
      },
      error: err => {}
    })
  }

  onStudentAdd() {
    if(this.studentForm.valid){
      let obj = {...this.studentForm.value, id: this._uuidService.uuid()}
      this.studentForm.resetForm()
      this._studentService.postStudent(obj).subscribe({
        next: data => { this._snackbarService.showAlert(data.msg) },
        error: err => {}
      })
    }else{
      this._snackbarService.showAlert(`Invalid Form`)
    }
  }

  onStudentUpdate() {
    if(this.studentForm.valid){
      let obj = {...this.studentForm.value, id: this.editObj.id}
      this.studentForm.resetForm()
      this._studentService.patchStudent(obj).subscribe({
        next: data => { this._snackbarService.showAlert(data.msg) },
        error: err => {}
      })
      this.isEditMode = false
      this._studentService.deleteFlag$.next(false)
      this._studentService.editId$.next('')
    }else{
      this._snackbarService.showAlert(`Invalid Form`)
    }
  }

  onCancel() {
    this.studentForm.resetForm()
    this.isEditMode = false
    this._studentService.deleteFlag$.next(false)
    this._studentService.editId$.next('')
  }

}