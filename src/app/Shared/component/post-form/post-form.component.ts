import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { IPost } from '../../models/post';
import { UuidService } from '../../service/uuid.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit,OnChanges {

  @ViewChild('title') title !: ElementRef;
  @ViewChild('body') body !: ElementRef;
  @ViewChild('completed') completed !: ElementRef;

isInEditMode : boolean = false
@Output() emitnewpost : EventEmitter<IPost> = new EventEmitter<IPost>()
@Input() onEditobj !: IPost
@Output() emitUpdateobj : EventEmitter<IPost> = new EventEmitter<IPost>()
  constructor(private _uuid : UuidService) { }


  ngOnChanges(changes: SimpleChanges): void {
   if(changes['onEditobj'].currentValue){
    this.isInEditMode = true
    this.title.nativeElement.value = this.onEditobj.title
    this.body.nativeElement.value = this.onEditobj.body,
    this.completed.nativeElement.value = this.onEditobj.completed

   }
  }

  ngOnInit(): void {
  }

  onAddPost(){
    if(this.title.nativeElement.value && this.body.nativeElement.value && this.completed.nativeElement.value){
      let NewpostObj : IPost = {
        title : this.title.nativeElement.value,
        body : this.body.nativeElement.value,
        completed : this.completed.nativeElement.value,
        id : this._uuid.uuid()
      }

       this.emitnewpost.emit(NewpostObj)
       this.title.nativeElement.value = ''
       this.body.nativeElement.value = ''
       this.completed.nativeElement.value = ''
       this.isInEditMode = false
    
    }

   

  }


  onpostUpdate(){
    if(this.title.nativeElement.value && this.body.nativeElement.value && this.completed.nativeElement.value){
      let NewUpdateObj : IPost = {
        title : this.title.nativeElement.value,
        body : this.body.nativeElement.value,
        completed : this.completed.nativeElement.value,
        id : this.onEditobj.id
      }

       this.emitUpdateobj.emit(NewUpdateObj)
       this.title.nativeElement.value = ''
       this.body.nativeElement.value = ''
       this.completed.nativeElement.value = ''
       this.isInEditMode = false
    
    }


  }

}
