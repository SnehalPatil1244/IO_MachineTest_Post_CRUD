import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IPost } from '../../models/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() PostData !: Array<IPost>
  @Output() emitRemoveId: EventEmitter<string> = new EventEmitter<string>()
  @Output() emiteditobj : EventEmitter<IPost> = new EventEmitter<IPost>()

  constructor(private _matdialog: MatDialog) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    let config = new MatDialogConfig
    config.width = '400px',
      config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This Id With ${id}`
    let matdialog = this._matdialog.open(GetConfirmationComponent, config)
    matdialog.afterClosed().subscribe(getconfirm => {
      if (getconfirm) {
        this.emitRemoveId.emit(id)

      }

    })

  }

  onEdit(post : IPost){
    this.emiteditobj.emit(post)

      

    }


  trackfun(index: number, post: IPost) {
    return post.id
  }

}
