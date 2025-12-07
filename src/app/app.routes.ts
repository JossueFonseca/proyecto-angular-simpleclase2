import { Routes } from '@angular/router';
import { PostsPageComponent } from './pages/posts-page/posts-page';

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', component: PostsPageComponent }
];