import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { PostsService } from '../../services/posts.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  constructor(
    private _uuid : UuidService,
    private _postService : PostsService,
    private _matRef : MatDialogRef<PostFormComponent>
  ) { }

  ngOnInit(): void {
  }

  onPostFormSubmit(postForm: NgForm){
    if(postForm.valid){
      let postObj = {...postForm.value, id: this._uuid.uuid()}
      this._postService.createNewPost(postObj)
            .subscribe(res => {
              console.log(res);
              this._matRef.close(res)
            })
    }
  }

}