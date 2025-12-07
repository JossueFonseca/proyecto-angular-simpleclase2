import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsStore } from '../../store/posts.store';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="post" *ngFor="let post of store.posts$ | async">

      <div class="post-title">{{ post.title }}</div>
      <div class="post-author">Autor: {{ post.author }}</div>
      <div>Votos: {{ post.votes }}</div>

      <div class="post-actions">
        <button (click)="store.voteUp(post.id)">👍</button>
        <button (click)="store.voteDown(post.id)">👎</button>
        <button class="delete" (click)="store.deletePost(post.id)">Eliminar</button>
      </div>

    </div>
  `
})
export class PostListComponent {
  constructor(public store: PostsStore) {}
}
