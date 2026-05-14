import { Component, OnInit } from '@angular/core';
import { IPost } from '../../models/post';
import { snackbarservice } from '../../service/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {


  geteditdata !: IPost
  PostArr  : Array<IPost> = [
    {
      completed: true,
      id: '1',
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
    },
    {
      completed: false,
      id: '2',
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
    },
    {
      completed: true,
      id: '3',
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
    },
    {
      completed: false,
      id: '4',
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
    }
  ];



  constructor(private _snackbar : snackbarservice) { }

  ngOnInit(): void {
  }


  onadd(post : IPost){
    this.PostArr.push(post)
    this._snackbar.opensnackbar(`The New Post is ${post.title} Is Added Successfully !!!!`)
  }


  onremove(id : string){
    let findindex = this.PostArr.findIndex(s => s.id === id)
    this.PostArr.splice(findindex , 1)
    this._snackbar.opensnackbar(`The Post Card Is Removed Successfully !!`)
  }


  onedit(post : IPost){
    this.geteditdata = post
    
  }

  onupdate(updatedobj : IPost){
    let findindex = this.PostArr.findIndex(s => s.id === updatedobj.id )
    this.PostArr[findindex] = updatedobj
    this._snackbar.opensnackbar(`The Post Is Updated successfully !!`)
  }




}
