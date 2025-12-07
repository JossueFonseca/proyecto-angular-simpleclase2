import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostFormComponent } from '../../components/post-form/post-form';
import { PostListComponent } from '../../components/post-list/post-list';
import { PostsStore } from '../../store/posts.store';

@Component({
  selector: 'app-posts-page',
  standalone: true,
  imports: [CommonModule, PostFormComponent, PostListComponent],
    template: `
      <div class="card">
        <div class="section-title">➕ Nuevo post</div>
        <app-post-form (postCreated)="addPost($event)"></app-post-form>
      </div>

      <div class="card">
        <div class="section-title">📋 Lista de posts</div>
        <app-post-list></app-post-list>
      </div>
    `
})
export class PostsPageComponent {

  constructor(private store: PostsStore) {}

  addPost(data: { title: string, author: string }) {
    this.store.addPost({
      id: Date.now(),
      title: data.title,
      author: data.author,
      votes: 0
    });
  }
}
