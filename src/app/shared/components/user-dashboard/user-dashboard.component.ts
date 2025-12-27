import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { Iuser } from '../../models/user';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  usersArr !: Array<Iuser>
  constructor(
    private _userService: UsersService
  ) { }

  ngOnInit(): void {
    this.getUserArray();
  }

  getUserArray(){
    this._userService.fetchAllUsers()
        .subscribe({
          next: res => {
            this.usersArr = res;
          },
          error: err => {
            console.log('an error occured');
          }
        })
  }

}
