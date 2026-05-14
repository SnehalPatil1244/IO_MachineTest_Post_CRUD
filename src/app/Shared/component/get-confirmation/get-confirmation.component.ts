import { Component, Inject, Injectable, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirmation',
  templateUrl: './get-confirmation.component.html',
  styleUrls: ['./get-confirmation.component.scss']
})
export class GetConfirmationComponent implements OnInit {
  getData !: string
  constructor(private _matdialogRef: MatDialogRef<GetConfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) msg: string
  ) { this.getData = msg }

  ngOnInit(): void {
  }


  onclose(flag: boolean) {
    this._matdialogRef.close(flag)
  }

}
