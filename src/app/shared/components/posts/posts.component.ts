import { Component, OnInit } from '@angular/core';
import { Iposts } from '../../models/posts';
import { PostsService } from '../../services/posts.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent implements OnInit {

  postArr !: Array<Iposts>
  constructor(
    private _postService : PostsService,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
    this._postService.fetchAllPosts()
                        .subscribe(res => {
                          this.postArr = res
                          console.log(res);
                          
                        })
  }

  dialogOpenClick(){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true;
    this._dialog.open(PostFormComponent, matConfig)
  }
}
