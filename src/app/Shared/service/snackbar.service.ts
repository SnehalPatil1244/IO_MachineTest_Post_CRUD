import { Injectable, OnInit } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable({
    providedIn : "root"
})
export class snackbarservice implements OnInit {
    constructor(private _matsnackbar : MatSnackBar){}
    ngOnInit(): void {
       
    }

    opensnackbar(msg : string){
        this._matsnackbar.open(msg , "close", {
            duration : 3000,
            horizontalPosition : "left",
            verticalPosition : "top"
        })
    }


}