import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istudent } from 'src/app/models/student';
import { StudentService } from 'src/app/services/student.service';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { ConfirmComponent } from '../confirm/confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  @Input() studentArray!: Array<Istudent>;
  deleteFlag: boolean = false;
  editId!: string; 

  constructor(
    private _studentService: StudentService,
    private _confirm: MatDialog,
    private _snackbarService: SnackbarService
  ) {}

  ngOnInit(): void {
    this._studentService.deleteFlag$.subscribe(data => { this.deleteFlag = data })
    this._studentService.editId$.subscribe(data => { this.editId = data })
  }

  onStudentEdit(obj: Istudent) {
    this._studentService.editObj$.next(obj)
    this.deleteFlag = true
    this.editId = obj.id
  }

  onStudentDelete(obj: Istudent) {

    let config = new MatDialogConfig()
    config.width = '400px'
    config.disableClose = true
    config.data = `Are you sure to delete student <strong>${obj.fname} ${obj.lname}</strong>?`

    this._confirm.open(ConfirmComponent, config).afterClosed().subscribe({
      next: data => {
        if(data){
          this._studentService.deleteStudent(obj).subscribe({
            next: data => { this._snackbarService.showAlert(data.msg) },
            error: err => {}
          })
        }
      },
      error: err => {}
    })
  }

}