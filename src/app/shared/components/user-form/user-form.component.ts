import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { Iuser } from '../../models/user';
import { UuidService } from '../../services/uuid.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  @ViewChild('userForm') userForm !: NgForm;
  userObj !: Iuser;
  userId !: string;
  isInEditMode : boolean = false;

  constructor(
    private _userService : UsersService,
    private _uuid : UuidService,
    private _router : Router,
    private _routes : ActivatedRoute,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    setTimeout(() => {
      this.editModeSetup();
    },0)
  }

  editModeSetup(){
    this.userId = this._routes.snapshot.params['userId']
    if(this.userId){
      this.isInEditMode = true;
      this._userService.fetchSingleUser(this.userId)
          .subscribe({
            next: res => {
              this.userObj = res;
              if(this.userForm){
                this.userForm.form.patchValue(this.userObj)
              }
            }
          })
    }
  }

  onUserFormSubmit(userform : NgForm){
    if(userform.valid){
      let userObj : Iuser = {...userform.value, userId: this._uuid.uuid()}
      this._userService.createNewUser(userObj)
          .subscribe({
            next: res => {
              console.log(res);
              this._router.navigate(['users'])
              this._snackbar.openSnackbar(`User ${res.userName} Added Succesfully !!`)
            }
          })
    }
  }

  onUserUpdate(){
    if(this.userForm.valid){
      let updatedObj : Iuser = {...this.userForm.value, userId : this.userId}
      this._userService.updateUser(updatedObj)
          .subscribe({
            next : res => {
              this._router.navigate(['users'])
              this._snackbar.openSnackbar(`User ${res.userName} Updated Succesfully !!`)
            },
            error: err => {
              console.log(err);
              this._snackbar.openSnackbar(err)
            }
          })
    }
  }

}
