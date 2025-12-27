import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { Iuser } from '../../models/user';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-user-info',
  templateUrl: './user-info.component.html',
  styleUrls: ['./user-info.component.scss']
})
export class UserInfoComponent implements OnInit {

  userId !: string;
  userObj !: Iuser;

  constructor(
    private _routes : ActivatedRoute,
    private _userService : UsersService,
    private _router : Router,
    private _snackbar : SnackbarService,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.getUserId();
  }

  getUserId(){
    this.userId = this._routes.snapshot.params['userId']
    this._userService.fetchSingleUser(this.userId)
        .subscribe({
          next: res => {
            this.userObj = res;
          }
        })
  }

  onRemoveUser(){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.data = `You Want To Remove ${this.userObj.userName} ?`
    this._dialog.open(GetConfirmComponent, matConfig)
        .afterClosed().subscribe({
          next: res => {
            if(res){
              this._userService.removeUser(this.userObj)
              .subscribe({
                next: res => {
                  this._router.navigate(['users'])
                  this._snackbar.openSnackbar(`The User ${this.userObj.userName} Removed Successfully !!`)
                },
                error: err => {
                    this._snackbar.openSnackbar(`${err}`)
                }
              })
            }
          }
        })
  }

}

// this._userService.removeUser(this.userObj)
//         .subscribe({
//           next: res => {
//             this._router.navigate(['users'])
//           },
//           error: err => {
//               this._snackbar.openSnackbar(`${err}`)
//           }
//         })
