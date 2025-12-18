import { Component, OnInit } from '@angular/core';
import { Istudent } from 'src/app/models/student';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-student-dash',
  templateUrl: './student-dash.component.html',
  styleUrls: ['./student-dash.component.scss']
})
export class StudentDashComponent implements OnInit {

  studentArray: Array<Istudent> = [];

  constructor(
    private _studentService: StudentService
  ) {}

  ngOnInit(): void {
    this._studentService.fetchAllStudent().subscribe({
      next: data => { this.studentArray = data },
      error: err => {},
    })
  }

}
