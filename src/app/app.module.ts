import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PostDashboardComponent } from './Shared/component/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './Shared/component/post-form/post-form.component';
import { PostCardComponent } from './Shared/component/post-card/post-card.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './Shared/Material/material.module';
import { GetConfirmationComponent } from './Shared/component/get-confirmation/get-confirmation.component';

@NgModule({
  declarations: [
    AppComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardComponent,
    GetConfirmationComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
