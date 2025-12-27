import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./shared/components/home/home.component";
import { UserDashboardComponent } from "./shared/components/user-dashboard/user-dashboard.component";
import { ProductDashboardComponent } from "./shared/components/product-dashboard/product-dashboard.component";
import { PageNotFoundComponent } from "./shared/components/page-not-found/page-not-found.component";
import { PostsComponent } from "./shared/components/posts/posts.component";
import { PostInfoComponent } from "./shared/components/post-info/post-info.component";
import { UserFormComponent } from "./shared/components/user-form/user-form.component";
import { UserInfoComponent } from "./shared/components/user-info/user-info.component";

const routeArr : Routes = [
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: '',
        // redirectTo: 'home',
        // pathMatch: "full"
        component: HomeComponent
    },
    {
        path: 'users',
        component: UserDashboardComponent
    },
    {
        path: 'users/addUser',
        component: UserFormComponent
    },
    {
        path: 'users/:userId',
        component: UserInfoComponent
    },
    {
        path: 'users/:userId/edit',
        component: UserFormComponent
    },
    {
        path: 'products',
        component: ProductDashboardComponent
    },
    {
        path: 'page-not-found',
        component: PageNotFoundComponent
    },
    {
        path: '**',
        redirectTo: 'page-not-found'
    }
]


@NgModule({
    imports: [RouterModule.forRoot(routeArr)],
    exports: [RouterModule]
})
export class AppRoutingModule{

}