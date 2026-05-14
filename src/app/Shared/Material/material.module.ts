import { NgModule } from "@angular/core";
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatSnackBarModule} from '@angular/material/snack-bar';


let MatArr = [MatCardModule,MatButtonModule,MatDialogModule,MatIconModule,MatSlideToggleModule,MatSnackBarModule]
@NgModule({
    imports : [...MatArr],
    exports : [...MatArr]
})
export class MaterialModule {

}