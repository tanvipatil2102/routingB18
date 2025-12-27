import { Injectable } from '@angular/core';
import { Iposts } from '../models/posts';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  postsArr: Array<Iposts> = [
  {
    id: 1,
    title: 'Getting Started with Angular',
    content: 'Angular is a powerful frontend framework used to build single page applications.',
  },
  {
    id: 2,
    title: 'Understanding Components',
    content: 'Components are the basic building blocks of an Angular application.',
  },
  {
    id: 3,
    title: 'What is Data Binding?',
    content: 'Data binding allows communication between the component and the template.',
  },
  {
    id: 4,
    title: 'Angular Directives Explained',
    content: 'Directives are used to add behavior to elements in Angular.',
  },
  {
    id: 5,
    title: 'Services and Dependency Injection',
    content: 'Services help you share data and logic across multiple components.',
  }
];


  constructor() { }

  fetchAllPosts(): Observable<Iposts[]>{
    return of(this.postsArr)
  }

  createNewPost(post: Iposts): Observable<Iposts>{
    this.postsArr.unshift(post)
    return of(post)
  }
}
