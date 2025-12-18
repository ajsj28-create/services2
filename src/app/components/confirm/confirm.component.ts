import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.scss']
})
export class ConfirmComponent implements OnInit {

  data!: string;

  constructor(
    private _confirm: MatDialogRef<ConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) getData: string
  ) {
    this.data = getData
  }

  ngOnInit(): void {
  }

  onClose(select: boolean) {
    this._confirm.close(select)
  }

}
