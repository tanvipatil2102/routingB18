import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { UserDashboardComponent } from './shared/components/user-dashboard/user-dashboard.component';
import { UserInfoComponent } from './shared/components/user-info/user-info.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ProductDashboardComponent } from './shared/components/product-dashboard/product-dashboard.component';
import { HomeComponent } from './shared/components/home/home.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { MaterialModule } from './material/material/material.module';
import { PostsComponent } from './shared/components/posts/posts.component';
import { PostFormComponent } from './shared/components/post-form/post-form.component';
import { PostCardsComponent } from './shared/components/post-cards/post-cards.component';
import { PostInfoComponent } from './shared/components/post-info/post-info.component';
import { FormsModule } from '@angular/forms';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    UserDashboardComponent,
    UserInfoComponent,
    UserFormComponent,
    NavbarComponent,
    ProductDashboardComponent,
    HomeComponent,
    PageNotFoundComponent,
    PostsComponent,
    PostFormComponent,
    PostCardsComponent,
    PostInfoComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    MaterialModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
