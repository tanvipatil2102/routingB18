import { Injectable } from '@angular/core';
import { Iuser } from '../models/user';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  usersArr: Array<Iuser> = [
  {
    "userId": "1",
    "userRole": "Admin",
    "userName": "Pratibha Patil",
    "image": "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    "description": "System administrator responsible for managing users and platform settings.",
    "email": "pratibha.patil@example.com",
    "contact": "9876543210",
    "active": true
  },
  {
    "userId": "2",
    "userRole": "User",
    "userName": "Rahul Deshmukh",
    "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    "description": "Registered user browsing products and placing orders regularly.",
    "email": "rahul.deshmukh@example.com",
    "contact": "9123456780",
    "active": true
  },
  {
    "userId": "3",
    "userRole": "User",
    "userName": "Akshay Shah",
    "image": "https://randomuser.me/api/portraits/men/32.jpg",
    "description": "Customer interested in organic and healthy lifestyle products.",
    "email": "akshay.shah@example.com",
    "contact": "9012345678",
    "active": false
  },
  {
    "userId": "4",
    "userRole": "Manager",
    "userName": "Amit Jadhav",
    "image": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    "description": "Operations manager handling inventory and supplier coordination.",
    "email": "amit.jadhav@example.com",
    "contact": "9988776655",
    "active": true
  },
  {
    "userId": "5",
    "userRole": "User",
    "userName": "Pooja Pawar",
    "image": "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    "description": "Active user exploring premium food grains and offers.",
    "email": "pooja.pawar@example.com",
    "contact": "8899776655",
    "active": false
  }
]


  constructor() { }

  fetchAllUsers(): Observable<Iuser[]> {
    return of(this.usersArr)
  }

  fetchSingleUser(userId : string): Observable<Iuser>{
    let userObj = this.usersArr.find(u => u.userId === userId) as Iuser
    return of(userObj)
  }

  createNewUser(user : Iuser): Observable<Iuser>{
    this.usersArr.unshift(user)
    return of(user)
  }

  updateUser(user: Iuser): Observable<Iuser>{
    let getIndex = this.usersArr.findIndex(u => u.userId === user.userId)
    this.usersArr[getIndex] = user
    return of(user)
  }

  removeUser(user: Iuser): Observable<Iuser>{
    let getIndex = this.usersArr.findIndex(u => u.userId === user.userId)
    this.usersArr.splice(getIndex, 1)
    return of(user)
  }
}
