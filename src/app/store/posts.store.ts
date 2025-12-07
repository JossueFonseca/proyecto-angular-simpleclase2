import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Post {
  id: number;
  title: string;
  author: string;
  votes: number;
}

@Injectable({ providedIn: 'root' })
export class PostsStore {

  private postsSubject = new BehaviorSubject<Post[]>([]);
  posts$ = this.postsSubject.asObservable();

  addPost(post: Post) {
    const current = this.postsSubject.value;
    this.postsSubject.next([...current, post]);
  }

  deletePost(id: number) {
    const filtered = this.postsSubject.value.filter(p => p.id !== id);
    this.postsSubject.next(filtered);
  }

  voteUp(id: number) {
    const updated = this.postsSubject.value.map(p =>
      p.id === id ? { ...p, votes: p.votes + 1 } : p
    );
    this.postsSubject.next(updated);
  }

  voteDown(id: number) {
    const updated = this.postsSubject.value.map(p =>
      p.id === id ? { ...p, votes: p.votes - 1 } : p
    );
    this.postsSubject.next(updated);
  }
}
